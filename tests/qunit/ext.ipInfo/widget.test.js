'use strict';

const IpInfoWidget = require( '../../../modules/ext.ipInfo/widget.js' );

QUnit.module( 'ext.ipInfo.widget', QUnit.newMwEnvironment( {
	messages: {
		'comma-separator': '&#32;en&#32;',
		'ipinfo-property-value-location-nested': '$1, $2'
	}
} ) );

QUnit.test( 'getLocation returns undefined when access is restricted', ( assert ) => {
	assert.strictEqual( IpInfoWidget.prototype.getLocation( undefined, undefined ), undefined );
} );

QUnit.test( 'getLocation returns null when there is no location data', ( assert ) => {
	assert.strictEqual( IpInfoWidget.prototype.getLocation( null, null ), null );
	assert.strictEqual( IpInfoWidget.prototype.getLocation( [], [] ), null );
} );

QUnit.test( 'getLocation returns a single place unchanged', ( assert ) => {
	assert.strictEqual( IpInfoWidget.prototype.getLocation( [], [ 'France' ] ), 'France' );
} );

QUnit.test( 'getLocation places each place inside the next with its own message', ( assert ) => {
	const location = [ { id: 1, label: 'Boxford' }, { id: 2, label: 'England' } ];
	assert.strictEqual(
		IpInfoWidget.prototype.getLocation( location, [ 'United Kingdom' ] ),
		'Boxford, England, United Kingdom',
		'does not use comma-separator, which some languages translate as "and"'
	);

	mw.messages.set( 'ipinfo-property-value-location-nested', '$2$1' );
	assert.strictEqual(
		IpInfoWidget.prototype.getLocation( location, [ 'United Kingdom' ] ),
		'United KingdomEnglandBoxford',
		'a language can put the larger place first'
	);
} );
