<?php
/*
 * Shop-Snippet "OneFam Vorbestellung (Runde und Kaufsperre)"
 * Geschrieben am 06.12.2026. Diese Datei ist die Quelle; im Shop steht derselbe
 * Code ohne die erste Zeile. Bereich: ueberall ausfuehren (global).
 * STAND 06.12.2026: NOCH NICHT IM SHOP — eingespielt wird erst nach Labis Ja.
 * PHP liess sich lokal nicht pruefen (kein php auf dem Mac); nach dem Einspielen
 * code_error der REST-Antwort ansehen und die Live-Seite messen.
 *
 * WARUM: Seit 06.12.2026 ist PodOS (Shirt-King) vom Shop getrennt. Niemand druckt
 * mehr ein einzelnes Teil auf Bestellung. Labi am selben Tag: nur noch BEZAHLTE
 * VORBESTELLUNG, hergestellt wird in Runden bei Druckstoff.
 *
 * LABIS ENTSCHEIDE VOM 06.12.2026 (docs/stand.md im Repo von onefam.ch):
 *   - Eine Runde laeuft hoechstens 8 Wochen (56 Tage, erster und letzter Tag zaehlen).
 *   - Der Auftrag geht hinaus, sobald 50 Vorbestellungen da sind; die Runde nimmt
 *     danach nichts mehr an.
 *   - Weniger als 50 am Ende: keine Herstellung, volle Erstattung.
 *   - Lieferung spaetestens 8 Wochen nach dem Auftrag. Oeffentlich steht EIN fester
 *     Tag: Rundenende + 56 Tage.
 *   - Zuerst nur Albanien; alles andere ist nicht bestellbar.
 *
 * WAS DIESES SNIPPET TUT:
 *   1) Haelt die Runde an EINER Stelle (onefam_vb_einstellung). onefam.ch liest sie
 *      ueber GET /wp-json/onefam/v1/vorbestellung und zeigt sie an
 *      (lib/shop/vorbestellung.ts). Die Runde steht bewusst nicht zweimal.
 *   2) Sperrt den Kauf: Bestellbar ist ein Produkt nur, wenn es zu einer OFFENEN
 *      Runde gehoert. Das gilt fuer jeden Weg in den Warenkorb, auch fuer die Store
 *      API, ueber die onefam.ch bestellt. Ohne Starttag ist NICHTS bestellbar.
 *      WooCommerce nimmt Teile, die nicht mehr bestellbar sind, selbst aus einem
 *      alten Warenkorb.
 *   3) Schreibt an jede Bestellung, zu welcher Runde sie gehoert und welche Tage dem
 *      Kunden zugesagt sind (_onefam_vb_runde, _onefam_vb_ende,
 *      _onefam_vb_liefertermin, _onefam_vb_schwelle).
 *   4) Haengt die Bedingungen der Vorbestellung an die Bestellbestaetigung. Der
 *      Liefertermin und der Ruecktrittsvorbehalt muessen dem Kunden auf einem
 *      dauerhaften Datentraeger zugehen (Art. 8 Abs. 7 RL 2011/83/EU).
 *   5) GET /wp-json/onefam/v1/vorbestellung/zaehler (nur Shop-Verwalter): wie viele
 *      bezahlte Bestellungen und Teile die Runde hat.
 *
 * SO WIRD EINE RUNDE GEFUEHRT (alles in onefam_vb_einstellung):
 *   Start:    'start' auf den ersten Tag setzen. Ab diesem Tag ist die Runde offen.
 *   Auftrag:  Sobald der Auftrag an den Hersteller gegangen ist, 'auftrag' auf diesen
 *             Tag setzen. Die Runde nimmt dann nichts mehr an.
 *   Naechste: 'nr' um eins erhoehen, 'produkte' setzen, 'start' neu, 'auftrag' leeren.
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
		// Albanien: Hoodie 2681, Sweater 2722, Shirt 3168 (im Katalog gemessen am 06.12.2026).
		'produkte'    => array( 2681, 2722, 3168 ),
		// Erster Tag der Runde, JJJJ-MM-TT. Leer: Die Runde ist geplant, nichts ist bestellbar.
		'start'       => '',
		// Tag, an dem der Auftrag an den Hersteller gegangen ist, JJJJ-MM-TT. Leer: noch nicht.
		'auftrag'     => '',
		// Laenge der Runde in Tagen; erster und letzter Tag zaehlen mit (56 = 8 Wochen).
		'tage'        => 56,
		// So viele Vorbestellungen braucht es, damit hergestellt wird.
		'schwelle'    => 50,
		// Lieferung spaetestens so viele Tage nach dem Auftrag bzw. nach dem Ende der Runde.
		'liefer_tage' => 56,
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
	$e       = onefam_vb_einstellung();
	$muster  = '/^\d{4}-\d{2}-\d{2}$/';
	$start   = preg_match( $muster, (string) $e['start'] ) ? $e['start'] : null;
	$auftrag = preg_match( $muster, (string) $e['auftrag'] ) ? $e['auftrag'] : null;
	// Der Tag in der Schweiz, unabhaengig von der Zeitzone in den WordPress-Einstellungen.
	// onefam.ch rechnet mit derselben Zeitzone (heuteImShop in lib/shop/vorbestellung.ts).
	$jetzt   = new DateTimeImmutable( 'now', new DateTimeZone( 'Europe/Zurich' ) );
	$heute   = $jetzt->format( 'Y-m-d' );

	$ende         = $start ? onefam_vb_plus( $start, (int) $e['tage'] - 1 ) : null;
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

	$fertig = array(
		'nr'           => (int) $e['nr'],
		'status'       => $status,
		'ids'          => array_map( 'intval', (array) $e['produkte'] ),
		'start'        => $start,
		'ende'         => $ende,
		'liefertermin' => $liefertermin,
		'schwelle'     => (int) $e['schwelle'],
	);
	return $fertig;
}

/* ── 2) Kaufsperre ─────────────────────────────────────────────────────────── */

function onefam_vb_kaufbar( $kaufbar, $produkt ) {
	if ( ! $kaufbar || ! ( $produkt instanceof WC_Product ) ) {
		return $kaufbar;
	}
	$stand = onefam_vb_stand();
	// Eine Variante gehoert zu ihrem Elternprodukt.
	$id = $produkt->get_parent_id() ? $produkt->get_parent_id() : $produkt->get_id();
	return 'offen' === $stand['status'] && in_array( (int) $id, $stand['ids'], true );
}
add_filter( 'woocommerce_is_purchasable', 'onefam_vb_kaufbar', 50, 2 );
add_filter( 'woocommerce_variation_is_purchasable', 'onefam_vb_kaufbar', 50, 2 );

/* ── 3) Runde an der Bestellung festhalten ─────────────────────────────────── */

/** Enthaelt die Bestellung ein Teil der Runde? */
function onefam_vb_in_bestellung( $order, $ids ) {
	foreach ( $order->get_items() as $position ) {
		if ( in_array( (int) $position->get_product_id(), $ids, true ) ) {
			return true;
		}
	}
	return false;
}

function onefam_vb_merken( $order ) {
	if ( ! ( $order instanceof WC_Order ) || $order->get_meta( '_onefam_vb_runde' ) ) {
		return;
	}
	$stand = onefam_vb_stand();
	if ( 'offen' !== $stand['status'] || ! onefam_vb_in_bestellung( $order, $stand['ids'] ) ) {
		return;
	}
	$order->update_meta_data( '_onefam_vb_runde', $stand['nr'] );
	$order->update_meta_data( '_onefam_vb_ende', $stand['ende'] );
	$order->update_meta_data( '_onefam_vb_liefertermin', $stand['liefertermin'] );
	$order->update_meta_data( '_onefam_vb_schwelle', $stand['schwelle'] );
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
 * %1$s = letzter Tag der Runde, %2$d = Mindestzahl, %3$s = spaetester Liefertag.
 */
function onefam_vb_mailtexte() {
	return array(
		'de' => array(
			'titel' => 'Deine Vorbestellung',
			'p1'    => 'Das ist eine Vorbestellung. Die Runde läuft längstens bis und mit %1$s. Sobald %2$d Vorbestellungen eingegangen sind, geben wir die Herstellung in Auftrag.',
			'p2'    => 'Liefertermin: Wir liefern spätestens am %3$s.',
			'p3'    => 'Kommen bis zum %1$s keine %2$d Vorbestellungen zusammen, wird nicht hergestellt und wir treten vom Vertrag zurück. Wir benachrichtigen dich dann unverzüglich und erstatten dir unverzüglich, spätestens innerhalb von 14 Tagen nach dem Ende der Runde, den gesamten Betrag einschliesslich der Versandkosten – über das Zahlungsmittel, mit dem du bezahlt hast.',
		),
		'en' => array(
			'titel' => 'Your pre-order',
			'p1'    => 'This is a pre-order. The round runs up to and including %1$s at the latest. As soon as %2$d pre-orders have been received, we place the production order.',
			'p2'    => 'Delivery date: we deliver on %3$s at the latest.',
			'p3'    => 'If fewer than %2$d pre-orders have been received by %1$s, nothing is produced and we withdraw from the contract. We will then inform you without undue delay and refund the full amount including shipping costs without undue delay, within 14 days of the end of the round at the latest, using the means of payment you paid with.',
		),
		'fr' => array(
			'titel' => 'Ta précommande',
			'p1'    => 'Il s’agit d’une précommande. La période de précommande court au plus tard jusqu’au %1$s inclus. Dès que %2$d précommandes sont enregistrées, nous lançons la fabrication.',
			'p2'    => 'Date de livraison : nous livrons au plus tard le %3$s.',
			'p3'    => 'Si moins de %2$d précommandes sont enregistrées au %1$s, rien n’est fabriqué et nous résilions le contrat. Nous t’en informons alors sans délai et te remboursons sans délai, au plus tard dans les 14 jours suivant la fin de la période, la totalité du montant, frais de livraison compris, par le moyen de paiement que tu as utilisé.',
		),
		'es' => array(
			'titel' => 'Tu reserva',
			'p1'    => 'Este pedido es una reserva anticipada. El periodo de reserva dura como muy tarde hasta el %1$s inclusive. En cuanto se reciban %2$d reservas, encargamos la fabricación.',
			'p2'    => 'Fecha de entrega: entregamos como muy tarde el %3$s.',
			'p3'    => 'Si el %1$s no se han alcanzado %2$d reservas, no se fabrica y desistimos del contrato. En ese caso te avisamos sin demora y te devolvemos sin demora, como muy tarde en los 14 días siguientes al final del periodo, el importe íntegro, gastos de envío incluidos, por el mismo medio de pago que utilizaste.',
		),
	);
}

function onefam_vb_mailblock( $lang, $ende, $liefertermin, $schwelle, $nur_text = false ) {
	$alle = onefam_vb_mailtexte();
	$lang = isset( $alle[ $lang ] ) ? $lang : 'en';
	$t    = $alle[ $lang ];
	$e    = onefam_vb_datum( $ende, $lang );
	$l    = onefam_vb_datum( $liefertermin, $lang );
	$abs  = array(
		sprintf( $t['p1'], $e, (int) $schwelle, $l ),
		sprintf( $t['p2'], $e, (int) $schwelle, $l ),
		sprintf( $t['p3'], $e, (int) $schwelle, $l ),
	);
	if ( $nur_text ) {
		return "\n" . mb_strtoupper( $t['titel'], 'UTF-8' ) . "\n\n" . implode( "\n\n", $abs ) . "\n\n";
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
	echo onefam_vb_mailblock( // phpcs:ignore WordPress.Security.EscapeOutput
		$lang,
		(string) $order->get_meta( '_onefam_vb_ende' ),
		(string) $order->get_meta( '_onefam_vb_liefertermin' ),
		(int) $order->get_meta( '_onefam_vb_schwelle' ),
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
			$stand     = onefam_vb_stand();
			$slugs     = array();
			$varianten = array();
			foreach ( $stand['ids'] as $id ) {
				$p = wc_get_product( $id );
				if ( ! $p || 'publish' !== $p->get_status() ) {
					continue;
				}
				$slugs[] = $p->get_slug();
				foreach ( $p->get_children() as $kind ) {
					$varianten[] = (int) $kind;
				}
			}
			$antwort = rest_ensure_response( array(
				'nr'           => $stand['nr'],
				'status'       => $stand['status'],
				'produkte'     => $slugs,
				'varianten'    => $varianten,
				'start'        => $stand['start'],
				'ende'         => $stand['ende'],
				'liefertermin' => $stand['liefertermin'],
				'schwelle'     => $stand['schwelle'],
				'stand'        => gmdate( 'c' ),
			) );
			$antwort->header( 'Cache-Control', 'public, max-age=300' );
			return $antwort;
		},
	) );

	// Nur fuer Shop-Verwalter: wie weit ist die Runde? Gezaehlt werden bezahlte
	// Bestellungen (in Bearbeitung, abgeschlossen) mit dem Merker dieser Runde.
	register_rest_route( 'onefam/v1', '/vorbestellung/zaehler', array(
		'methods'             => 'GET',
		'permission_callback' => function () {
			return current_user_can( 'manage_woocommerce' );
		},
		'callback'            => function () {
			$stand        = onefam_vb_stand();
			$bestellungen = 0;
			$teile        = array();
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
						$name           = $position->get_name();
						$teile[ $name ] = ( isset( $teile[ $name ] ) ? $teile[ $name ] : 0 ) + (int) $position->get_quantity();
					}
				}
			}
			ksort( $teile );
			return rest_ensure_response( array(
				'runde'        => $stand,
				'bestellungen' => $bestellungen,
				'schwelle'     => $stand['schwelle'],
				'teile_gesamt' => array_sum( $teile ),
				'teile'        => $teile,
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
			$stand = onefam_vb_stand();
			$lang  = (string) $anfrage->get_param( 'lang' );
			// Ohne Starttag gibt es keine Tage; dann mit Beispieltagen, damit der Wortlaut pruefbar ist.
			$ende  = $stand['ende'] ? $stand['ende'] : '2027-02-28';
			$lt    = $stand['liefertermin'] ? $stand['liefertermin'] : '2027-04-25';
			return rest_ensure_response( array(
				'lang'     => $lang,
				'beispiel' => ! $stand['ende'],
				'html'     => onefam_vb_mailblock( $lang, $ende, $lt, $stand['schwelle'], false ),
				'text'     => onefam_vb_mailblock( $lang, $ende, $lt, $stand['schwelle'], true ),
			) );
		},
	) );
} );
