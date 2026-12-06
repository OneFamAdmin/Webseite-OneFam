<?php
/*
 * Shop-Snippet "OneFam Vorbestellung (Runde und Kaufsperre)"
 * Geschrieben am 06.12.2026. Diese Datei ist die Quelle; im Shop steht derselbe
 * Code ohne die erste Zeile. Bereich: ueberall ausfuehren (global).
 * Labis Ja zum Einspielen: 06.12.2026 abends. Ob und seit wann es im Shop steht: docs/stand.md.
 * PHP liess sich lokal nicht pruefen (kein php auf dem Mac); nach dem Einspielen
 * code_error der REST-Antwort ansehen und die Live-Seite messen.
 *
 * WARUM: Seit 06.12.2026 ist PodOS (Shirt-King) vom Shop getrennt. Niemand druckt
 * mehr ein einzelnes Teil auf Bestellung. Labi am selben Tag: nur noch BEZAHLTE
 * VORBESTELLUNG, hergestellt wird in Runden bei Druckstoff.
 *
 * LABIS ENTSCHEIDE VOM 06.12.2026 (docs/stand.md im Repo von onefam.ch):
 *   - Eine Runde laeuft hoechstens 8 Wochen (56 Tage, erster und letzter Tag zaehlen).
 *   - Hergestellt wird JE GRUPPE, sobald 25 Stueck vorbestellt sind (Druckstoff:
 *     25 je Motiv). Der Hoodie (Siebdruck) zaehlt fuer sich, Shirt und Sweater zaehlen
 *     zusammen. Jede Gruppe geht fuer sich in Auftrag und nimmt danach nichts mehr an.
 *   - Mindestmenge einer Gruppe am Ende nicht erreicht: keine Herstellung, das Geld
 *     fuer diese Teile geht zurueck.
 *   - Lieferung spaetestens 8 Wochen nach dem Auftrag. Oeffentlich steht EIN fester
 *     Tag: Rundenende + 56 Tage.
 *   - Zuerst nur Albanien; alles andere ist nicht bestellbar.
 *
 * WAS DIESES SNIPPET TUT:
 *   1) Haelt die Runde an EINER Stelle (onefam_vb_einstellung). onefam.ch liest sie
 *      ueber GET /wp-json/onefam/v1/vorbestellung und zeigt sie an
 *      (lib/shop/vorbestellung.ts). Die Runde steht bewusst nicht zweimal.
 *   2) Sperrt den Kauf: Bestellbar ist ein Produkt nur, wenn es zu einer OFFENEN
 *      Gruppe gehoert. Das gilt fuer jeden Weg in den Warenkorb, auch fuer die Store
 *      API, ueber die onefam.ch bestellt. Ohne Starttag ist NICHTS bestellbar.
 *      WooCommerce nimmt Teile, die nicht mehr bestellbar sind, selbst aus einem
 *      alten Warenkorb.
 *   3) Schreibt an jede Bestellung, zu welcher Runde sie gehoert und welche Tage dem
 *      Kunden zugesagt sind (_onefam_vb_runde, _onefam_vb_ende,
 *      _onefam_vb_liefertermin, _onefam_vb_gruppen = Gruppe und Mindestmenge).
 *   4) Haengt die Bedingungen der Vorbestellung an die Bestellbestaetigung. Der
 *      Liefertermin und der Ruecktrittsvorbehalt muessen dem Kunden auf einem
 *      dauerhaften Datentraeger zugehen (Art. 8 Abs. 7 RL 2011/83/EU).
 *   5) GET /wp-json/onefam/v1/vorbestellung/zaehler (nur Shop-Verwalter): wie viele
 *      Stueck jede Gruppe in bezahlten Bestellungen hat.
 *
 * SO WIRD EINE RUNDE GEFUEHRT (alles in onefam_vb_einstellung):
 *   Start:    'start' auf den ersten Tag setzen. AB DIESEM TAG OEFFNET DIE RUNDE VON
 *             SELBST. Soll sie nicht oeffnen: 'start' leeren.
 *   Auftrag:  Sobald der Auftrag einer Gruppe an den Hersteller gegangen ist, in dieser
 *             Gruppe 'auftrag' auf diesen Tag setzen. Die Gruppe nimmt dann nichts mehr
 *             an; die andere sammelt weiter.
 *   Naechste: 'nr' um eins erhoehen, 'produkte' der Gruppen setzen, 'start' neu,
 *             'auftrag' leeren.
 *   Der Liefertermin, der Kunden zugesagt wurde, steht an ihrer Bestellung und
 *   aendert sich dadurch nicht.
 *
 * ZURUECKNEHMEN: Snippet deaktivieren. Dann ist wieder alles bestellbar wie vorher —
 * also nur tun, wenn ein Hersteller dahintersteht.
 *
 * Kein JavaScript in diesem Snippet.
 */

function onefam_vb_einstellung() {
	return array(
		'nr'          => 1,
		// Erster Tag der Runde, JJJJ-MM-TT. Leer: Die Runde ist geplant, nichts ist bestellbar.
		// Labi am 06.12.2026: Start am 04.01.2027.
		'start'       => '2027-01-04',
		// Laenge der Runde in Tagen; erster und letzter Tag zaehlen mit (56 = 8 Wochen).
		'tage'        => 56,
		// Lieferung spaetestens so viele Tage nach dem Auftrag bzw. nach dem Ende der Runde.
		'liefer_tage' => 56,
		// Was zusammen hergestellt wird. 'schwelle': so viele Stueck braucht die Gruppe.
		// 'auftrag': Tag, an dem ihr Auftrag an den Hersteller gegangen ist (JJJJ-MM-TT), sonst leer.
		// Die Namen 'hoodie' und 'shirt_sweater' kennt auch onefam.ch (VorbestellHinweis.tsx)
		// und dieses Snippet (onefam_vb_mailtexte) — danach wird der Satz gewaehlt.
		'gruppen'     => array(
			// Albanien Hoodie 2681 (im Katalog gemessen am 06.12.2026). Siebdruck, zaehlt fuer sich.
			'hoodie'        => array( 'produkte' => array( 2681 ), 'schwelle' => 25, 'auftrag' => '' ),
			// Albanien Sweater 2722 und Shirt 3168 zaehlen zusammen.
			'shirt_sweater' => array( 'produkte' => array( 2722, 3168 ), 'schwelle' => 25, 'auftrag' => '' ),
		),
	);
}

/** JJJJ-MM-TT plus n Tage. */
function onefam_vb_plus( $tag, $tage ) {
	$d = DateTimeImmutable::createFromFormat( '!Y-m-d', $tag, new DateTimeZone( 'UTC' ) );
	return $d ? $d->modify( '+' . (int) $tage . ' days' )->format( 'Y-m-d' ) : null;
}

/** Die Runde mit allem, was sich aus der Einstellung ergibt. Einmal je Anfrage gerechnet. */
function onefam_vb_stand() {
	static $fertig = null;
	if ( null !== $fertig ) {
		return $fertig;
	}
	$e      = onefam_vb_einstellung();
	$muster = '/^\d{4}-\d{2}-\d{2}$/';
	$start  = preg_match( $muster, (string) $e['start'] ) ? $e['start'] : null;
	// Der Tag in der Schweiz, unabhaengig von der Zeitzone in den WordPress-Einstellungen.
	// onefam.ch rechnet mit derselben Zeitzone (heuteImShop in lib/shop/vorbestellung.ts).
	$jetzt  = new DateTimeImmutable( 'now', new DateTimeZone( 'Europe/Zurich' ) );
	$heute  = $jetzt->format( 'Y-m-d' );
	$ende   = $start ? onefam_vb_plus( $start, (int) $e['tage'] - 1 ) : null;

	$gruppen = array();
	foreach ( (array) $e['gruppen'] as $id => $g ) {
		$auftrag      = preg_match( $muster, (string) $g['auftrag'] ) ? $g['auftrag'] : null;
		$liefertermin = $ende ? onefam_vb_plus( $ende, (int) $e['liefer_tage'] ) : null;
		// Ging der Auftrag frueher hinaus, wird frueher geliefert — nie spaeter als zugesagt.
		if ( $auftrag && $liefertermin ) {
			$frueher = onefam_vb_plus( $auftrag, (int) $e['liefer_tage'] );
			if ( $frueher && $frueher < $liefertermin ) {
				$liefertermin = $frueher;
			}
		}
		if ( ! $start || ! $ende || ! $liefertermin ) {
			$status = 'geplant';
		} elseif ( $auftrag ) {
			$status = 'herstellung';
		} elseif ( $heute < $start ) {
			$status = 'geplant';
		} elseif ( $heute > $ende ) {
			$status = 'beendet';
		} else {
			$status = 'offen';
		}
		$gruppen[ (string) $id ] = array(
			'status'       => $status,
			'ids'          => array_map( 'intval', (array) $g['produkte'] ),
			'schwelle'     => (int) $g['schwelle'],
			'liefertermin' => $liefertermin,
		);
	}

	$fertig = array(
		'nr'      => (int) $e['nr'],
		'start'   => $start,
		'ende'    => $ende,
		'gruppen' => $gruppen,
	);
	return $fertig;
}

/** Zu welcher Gruppe gehoert ein Produkt (Elternprodukt, nicht Variante)? null: zu keiner. */
function onefam_vb_gruppe_von( $produkt_id ) {
	$stand = onefam_vb_stand();
	foreach ( $stand['gruppen'] as $id => $g ) {
		if ( in_array( (int) $produkt_id, $g['ids'], true ) ) {
			return (string) $id;
		}
	}
	return null;
}

/* ── 2) Kaufsperre ─────────────────────────────────────────────────────────── */

function onefam_vb_kaufbar( $kaufbar, $produkt ) {
	if ( ! $kaufbar || ! ( $produkt instanceof WC_Product ) ) {
		return $kaufbar;
	}
	// Eine Variante gehoert zu ihrem Elternprodukt.
	$id     = $produkt->get_parent_id() ? $produkt->get_parent_id() : $produkt->get_id();
	$gruppe = onefam_vb_gruppe_von( $id );
	if ( null === $gruppe ) {
		return false;
	}
	$stand = onefam_vb_stand();
	return 'offen' === $stand['gruppen'][ $gruppe ]['status'];
}
add_filter( 'woocommerce_is_purchasable', 'onefam_vb_kaufbar', 50, 2 );
add_filter( 'woocommerce_variation_is_purchasable', 'onefam_vb_kaufbar', 50, 2 );

/* ── 3) Runde an der Bestellung festhalten ─────────────────────────────────── */

function onefam_vb_merken( $order ) {
	if ( ! ( $order instanceof WC_Order ) || $order->get_meta( '_onefam_vb_runde' ) ) {
		return;
	}
	$stand        = onefam_vb_stand();
	$gruppen      = array();
	$liefertermin = '';
	foreach ( $order->get_items() as $position ) {
		$gruppe = onefam_vb_gruppe_von( (int) $position->get_product_id() );
		if ( null === $gruppe || 'offen' !== $stand['gruppen'][ $gruppe ]['status'] ) {
			continue;
		}
		$gruppen[ $gruppe ] = (int) $stand['gruppen'][ $gruppe ]['schwelle'];
		if ( (string) $stand['gruppen'][ $gruppe ]['liefertermin'] > $liefertermin ) {
			$liefertermin = (string) $stand['gruppen'][ $gruppe ]['liefertermin'];
		}
	}
	if ( ! $gruppen ) {
		return;
	}
	$order->update_meta_data( '_onefam_vb_runde', $stand['nr'] );
	$order->update_meta_data( '_onefam_vb_ende', $stand['ende'] );
	$order->update_meta_data( '_onefam_vb_liefertermin', $liefertermin );
	// Gruppe => Mindestmenge, wie sie dem Kunden beim Bestellen genannt wurde.
	$order->update_meta_data( '_onefam_vb_gruppen', wp_json_encode( $gruppen ) );
	$order->save();
}
// Block-Kasse (auch Bestellungen ueber onefam.ch) und die alte Kasse — dieselben
// Stellen wie die Sprache der Bestellung (Snippet 117), direkt danach.
add_action( 'woocommerce_store_api_checkout_order_processed', 'onefam_vb_merken', 6 );
add_action( 'woocommerce_checkout_order_created', 'onefam_vb_merken', 6 );

/* ── 4) Bedingungen in der Bestellbestaetigung ─────────────────────────────── */

/** "2027-02-28" in der Schreibweise der Sprache, wie auf onefam.ch (datumText). */
function onefam_vb_datum( $tag, $lang ) {
	if ( ! preg_match( '/^(\d{4})-(\d{2})-(\d{2})$/', (string) $tag, $t ) ) {
		return (string) $tag;
	}
	$monate = array(
		'de' => array( 'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember' ),
		'en' => array( 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December' ),
		'fr' => array( 'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre' ),
		'es' => array( 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre' ),
	);
	$lang  = isset( $monate[ $lang ] ) ? $lang : 'en';
	$tagnr = (int) $t[3];
	$monat = $monate[ $lang ][ (int) $t[2] - 1 ];
	if ( 'de' === $lang ) {
		return $tagnr . '. ' . $monat . ' ' . $t[1];
	}
	if ( 'es' === $lang ) {
		return $tagnr . ' de ' . $monat . ' de ' . $t[1];
	}
	if ( 'fr' === $lang && 1 === $tagnr ) {
		return '1er ' . $monat . ' ' . $t[1];
	}
	return $tagnr . ' ' . $monat . ' ' . $t[1];
}

/**
 * Die Bedingungen der Vorbestellung, wie sie auch auf der Produktseite und an der
 * Kasse von onefam.ch stehen (messages/<sprache>.json, shop_seiten.vb_*). Wer hier
 * einen Satz aendert, aendert ihn auch dort — und in den AGB des Shops, Ziffer 4.
 * Die Saetze 'g_...' nennen die Mindestmenge einer Gruppe (%d).
 */
function onefam_vb_mailtexte() {
	return array(
		'de' => array(
			'titel'           => 'Deine Vorbestellung',
			'p1'              => 'Das ist eine Vorbestellung. Die Runde läuft längstens bis und mit %s.',
			'g_hoodie'        => 'Hoodies werden hergestellt, sobald %d Stück dieser Kollektion vorbestellt sind.',
			'g_shirt_sweater' => 'Shirts und Sweater werden hergestellt, sobald zusammen %d Stück dieser Kollektion vorbestellt sind.',
			'g_sonst'         => 'Hergestellt wird, sobald %d Stück vorbestellt sind.',
			'p2'              => 'Liefertermin: Wir liefern spätestens am %s.',
			'p3'              => 'Wird die Mindestmenge bis zum %s nicht erreicht, werden diese Teile nicht hergestellt und wir treten insoweit vom Vertrag zurück. Wir benachrichtigen dich dann unverzüglich und erstatten dir unverzüglich, spätestens innerhalb von 14 Tagen nach dem Ende der Runde, den Kaufpreis dieser Teile über das Zahlungsmittel, mit dem du bezahlt hast. Wird dadurch nichts aus deiner Bestellung geliefert, erstatten wir auch die Versandkosten.',
		),
		'en' => array(
			'titel'           => 'Your pre-order',
			'p1'              => 'This is a pre-order. The round runs up to and including %s at the latest.',
			'g_hoodie'        => 'Hoodies are produced as soon as %d pieces of this collection have been pre-ordered.',
			'g_shirt_sweater' => 'Shirts and sweaters are produced as soon as %d pieces of this collection have been pre-ordered in total.',
			'g_sonst'         => 'Production starts as soon as %d pieces have been pre-ordered.',
			'p2'              => 'Delivery date: we deliver on %s at the latest.',
			'p3'              => 'If the minimum quantity is not reached by %s, these pieces are not produced and we withdraw from the contract to that extent. We will then inform you without undue delay and refund the price of these pieces without undue delay, within 14 days of the end of the round at the latest, using the means of payment you paid with. If nothing from your order is delivered as a result, we also refund the shipping costs.',
		),
		'fr' => array(
			'titel'           => 'Ta précommande',
			'p1'              => 'Il s’agit d’une précommande. La période de précommande court au plus tard jusqu’au %s inclus.',
			'g_hoodie'        => 'Les hoodies sont fabriqués dès que %d pièces de cette collection sont précommandées.',
			'g_shirt_sweater' => 'Les shirts et les sweaters sont fabriqués dès que %d pièces de cette collection sont précommandées au total.',
			'g_sonst'         => 'La fabrication est lancée dès que %d pièces sont précommandées.',
			'p2'              => 'Date de livraison : nous livrons au plus tard le %s.',
			'p3'              => 'Si la quantité minimale n’est pas atteinte au %s, ces pièces ne sont pas fabriquées et nous résilions le contrat dans cette mesure. Nous t’en informons alors sans délai et te remboursons sans délai, au plus tard dans les 14 jours suivant la fin de la période, le prix de ces pièces par le moyen de paiement que tu as utilisé. Si plus rien de ta commande n’est livré, nous remboursons aussi les frais de livraison.',
		),
		'es' => array(
			'titel'           => 'Tu reserva',
			'p1'              => 'Este pedido es una reserva anticipada. El periodo de reserva dura como muy tarde hasta el %s inclusive.',
			'g_hoodie'        => 'Los hoodies se fabrican en cuanto haya %d unidades reservadas de esta colección.',
			'g_shirt_sweater' => 'Los shirts y los sweaters se fabrican en cuanto haya %d unidades reservadas de esta colección en total.',
			'g_sonst'         => 'La fabricación se encarga en cuanto haya %d unidades reservadas.',
			'p2'              => 'Fecha de entrega: entregamos como muy tarde el %s.',
			'p3'              => 'Si el %s no se ha alcanzado la cantidad mínima, estas piezas no se fabrican y desistimos del contrato en esa parte. En ese caso te avisamos sin demora y te devolvemos sin demora, como muy tarde en los 14 días siguientes al final del periodo, el precio de estas piezas por el mismo medio de pago que utilizaste. Si no se entrega nada de tu pedido, devolvemos también los gastos de envío.',
		),
	);
}

/** $gruppen: Gruppe => Mindestmenge, wie an der Bestellung gemerkt. */
function onefam_vb_mailblock( $lang, $ende, $liefertermin, $gruppen, $nur_text = false ) {
	$alle = onefam_vb_mailtexte();
	$lang = isset( $alle[ $lang ] ) ? $lang : 'en';
	$t    = $alle[ $lang ];
	$e    = onefam_vb_datum( $ende, $lang );
	$l    = onefam_vb_datum( $liefertermin, $lang );
	$ab   = array();
	foreach ( (array) $gruppen as $gruppe => $schwelle ) {
		$satz = isset( $t[ 'g_' . $gruppe ] ) ? $t[ 'g_' . $gruppe ] : $t['g_sonst'];
		$ab[] = sprintf( $satz, (int) $schwelle );
	}
	$abs = array(
		sprintf( $t['p1'], $e ) . ( $ab ? ' ' . implode( ' ', $ab ) : '' ),
		sprintf( $t['p2'], $l ),
		sprintf( $t['p3'], $e ),
	);
	if ( $nur_text ) {
		$titel = function_exists( 'mb_strtoupper' ) ? mb_strtoupper( $t['titel'], 'UTF-8' ) : $t['titel'];
		return "\n" . $titel . "\n\n" . implode( "\n\n", $abs ) . "\n\n";
	}
	$aus = '<h2 style="margin:28px 0 10px;">' . esc_html( $t['titel'] ) . '</h2>';
	foreach ( $abs as $a ) {
		$aus .= '<p style="margin:0 0 8px;">' . esc_html( $a ) . '</p>';
	}
	return '<div style="margin-top:32px;">' . $aus . '</div>';
}

// Rang 15: vor der Widerrufsbelehrung (Snippet 117, Rang 20).
add_action( 'woocommerce_email_after_order_table', function ( $order, $sent_to_admin = false, $plain_text = false, $email = null ) {
	if ( ! ( $order instanceof WC_Order ) || ! $order->get_meta( '_onefam_vb_runde' ) ) {
		return;
	}
	$art = is_object( $email ) && isset( $email->id ) ? $email->id : '';
	// An den Kunden: Bestaetigung. An den Shop: die neue Bestellung, damit Labi die Runde sieht.
	if ( ! in_array( $art, array( 'customer_processing_order', 'customer_on_hold_order', 'new_order' ), true ) ) {
		return;
	}
	$lang = function_exists( 'onefam_bestellsprache' ) ? onefam_bestellsprache( $order ) : 'en';
	if ( $sent_to_admin ) {
		$lang = 'de';
	}
	$gruppen = json_decode( (string) $order->get_meta( '_onefam_vb_gruppen' ), true );
	echo onefam_vb_mailblock( // phpcs:ignore WordPress.Security.EscapeOutput
		$lang,
		(string) $order->get_meta( '_onefam_vb_ende' ),
		(string) $order->get_meta( '_onefam_vb_liefertermin' ),
		is_array( $gruppen ) ? $gruppen : array(),
		(bool) $plain_text
	);
}, 15, 4 );

/* ── 1) und 5) Schnittstellen ──────────────────────────────────────────────── */

add_action( 'rest_api_init', function () {

	// Oeffentlich, nur lesend: die Runde fuer onefam.ch.
	register_rest_route( 'onefam/v1', '/vorbestellung', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function () {
			$stand   = onefam_vb_stand();
			$gruppen = array();
			foreach ( $stand['gruppen'] as $id => $g ) {
				$slugs     = array();
				$varianten = array();
				foreach ( $g['ids'] as $produkt_id ) {
					$p = wc_get_product( $produkt_id );
					if ( ! $p || 'publish' !== $p->get_status() ) {
						continue;
					}
					$slugs[] = $p->get_slug();
					foreach ( $p->get_children() as $kind ) {
						$varianten[] = (int) $kind;
					}
				}
				$gruppen[] = array(
					'id'           => (string) $id,
					'status'       => $g['status'],
					'produkte'     => $slugs,
					'varianten'    => $varianten,
					'schwelle'     => $g['schwelle'],
					'liefertermin' => $g['liefertermin'],
				);
			}
			$antwort = rest_ensure_response( array(
				'nr'      => $stand['nr'],
				'start'   => $stand['start'],
				'ende'    => $stand['ende'],
				'gruppen' => $gruppen,
				'stand'   => gmdate( 'c' ),
			) );
			$antwort->header( 'Cache-Control', 'public, max-age=300' );
			return $antwort;
		},
	) );

	// Nur fuer Shop-Verwalter: wie weit ist jede Gruppe? Gezaehlt werden die STUECK in
	// bezahlten Bestellungen (in Bearbeitung, abgeschlossen) mit dem Merker dieser Runde.
	register_rest_route( 'onefam/v1', '/vorbestellung/zaehler', array(
		'methods'             => 'GET',
		'permission_callback' => function () {
			return current_user_can( 'manage_woocommerce' );
		},
		'callback'            => function () {
			$stand        = onefam_vb_stand();
			$bestellungen = 0;
			$zahl         = array();
			foreach ( $stand['gruppen'] as $id => $g ) {
				$zahl[ $id ] = array( 'stueck' => 0, 'schwelle' => $g['schwelle'], 'status' => $g['status'], 'teile' => array() );
			}
			if ( $stand['start'] ) {
				$alle = wc_get_orders( array(
					'limit'        => 1000,
					'status'       => array( 'wc-processing', 'wc-completed' ),
					'date_created' => '>=' . $stand['start'],
				) );
				foreach ( $alle as $order ) {
					if ( (int) $order->get_meta( '_onefam_vb_runde' ) !== $stand['nr'] ) {
						continue;
					}
					$bestellungen++;
					foreach ( $order->get_items() as $position ) {
						$gruppe = onefam_vb_gruppe_von( (int) $position->get_product_id() );
						if ( null === $gruppe ) {
							continue;
						}
						$menge                      = (int) $position->get_quantity();
						$name                       = $position->get_name();
						$zahl[ $gruppe ]['stueck'] += $menge;
						$zahl[ $gruppe ]['teile'][ $name ] = ( isset( $zahl[ $gruppe ]['teile'][ $name ] ) ? $zahl[ $gruppe ]['teile'][ $name ] : 0 ) + $menge;
					}
				}
			}
			return rest_ensure_response( array(
				'nr'           => $stand['nr'],
				'start'        => $stand['start'],
				'ende'         => $stand['ende'],
				'bestellungen' => $bestellungen,
				'gruppen'      => $zahl,
			) );
		},
	) );

	// Nur fuer Shop-Verwalter: der Block, wie er in der Mail steht — pruefen ohne Bestellung.
	register_rest_route( 'onefam/v1', '/vorbestellung/mailvorschau', array(
		'methods'             => 'GET',
		'permission_callback' => function () {
			return current_user_can( 'manage_woocommerce' );
		},
		'callback'            => function ( WP_REST_Request $anfrage ) {
			$stand   = onefam_vb_stand();
			$lang    = (string) $anfrage->get_param( 'lang' );
			$gruppen = array();
			$lt      = '';
			foreach ( $stand['gruppen'] as $id => $g ) {
				$gruppen[ $id ] = $g['schwelle'];
				if ( (string) $g['liefertermin'] > $lt ) {
					$lt = (string) $g['liefertermin'];
				}
			}
			// Ohne Starttag gibt es keine Tage; dann mit Beispieltagen, damit der Wortlaut pruefbar ist.
			$ende = $stand['ende'] ? $stand['ende'] : '2027-02-28';
			$lt   = $lt ? $lt : '2027-04-25';
			return rest_ensure_response( array(
				'lang'     => $lang,
				'beispiel' => ! $stand['ende'],
				'html'     => onefam_vb_mailblock( $lang, $ende, $lt, $gruppen, false ),
				'text'     => onefam_vb_mailblock( $lang, $ende, $lt, $gruppen, true ),
			) );
		},
	) );
} );
