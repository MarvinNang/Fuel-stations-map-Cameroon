var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Activesites_2 = new ol.format.GeoJSON();
var features_Activesites_2 = format_Activesites_2.readFeatures(json_Activesites_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Activesites_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Activesites_2.addFeatures(features_Activesites_2);
var lyr_Activesites_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Activesites_2, 
                style: style_Activesites_2,
                popuplayertitle: 'Active sites',
                interactive: true,
                title: '<img src="styles/legend/Activesites_2.png" /> Active sites'
            });
var format_PlannedMegabhubsDouala_3 = new ol.format.GeoJSON();
var features_PlannedMegabhubsDouala_3 = format_PlannedMegabhubsDouala_3.readFeatures(json_PlannedMegabhubsDouala_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PlannedMegabhubsDouala_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PlannedMegabhubsDouala_3.addFeatures(features_PlannedMegabhubsDouala_3);
var lyr_PlannedMegabhubsDouala_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PlannedMegabhubsDouala_3, 
                style: style_PlannedMegabhubsDouala_3,
                popuplayertitle: 'Planned Megabhubs Douala',
                interactive: true,
                title: '<img src="styles/legend/PlannedMegabhubsDouala_3.png" /> Planned Megabhubs Douala'
            });
var format_FuelstationsDoualaCameroon_4 = new ol.format.GeoJSON();
var features_FuelstationsDoualaCameroon_4 = format_FuelstationsDoualaCameroon_4.readFeatures(json_FuelstationsDoualaCameroon_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FuelstationsDoualaCameroon_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FuelstationsDoualaCameroon_4.addFeatures(features_FuelstationsDoualaCameroon_4);
var lyr_FuelstationsDoualaCameroon_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FuelstationsDoualaCameroon_4, 
                style: style_FuelstationsDoualaCameroon_4,
                popuplayertitle: 'Fuel stations Douala Cameroon',
                interactive: true,
    title: 'Fuel stations Douala Cameroon<br />\
    <img src="styles/legend/FuelstationsDoualaCameroon_4_0.png" /> BOCOM Petroleum SA<br />\
    <img src="styles/legend/FuelstationsDoualaCameroon_4_1.png" /> Neptune Oil SA<br />\
    <img src="styles/legend/FuelstationsDoualaCameroon_4_2.png" /> <br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_Activesites_2.setVisible(true);lyr_PlannedMegabhubsDouala_3.setVisible(true);lyr_FuelstationsDoualaCameroon_4.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_GoogleMaps_1,lyr_Activesites_2,lyr_PlannedMegabhubsDouala_3,lyr_FuelstationsDoualaCameroon_4];
lyr_Activesites_2.set('fieldAliases', {'Station_ID': 'Station_ID', 'City': 'City', 'Cluster': 'Cluster', 'Station Name': 'Station Name', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Acquisition End': 'Acquisition End', 'Civil End': 'Civil End', 'Energy End': 'Energy End', 'Equipment': 'Equipment', 'Commissioning': 'Commissioning', 'Go Live': 'Go Live', 'Installation Status': 'Installation Status', 'Progress (%)': 'Progress (%)', 'Subcontractor': 'Subcontractor', 'Landlord': 'Landlord', 'Signed by': 'Signed by', 'Land Duration(Year)': 'Land Duration(Year)', 'Land Amount (FCFA/Year)': 'Land Amount (FCFA/Year)', 'Payment Date': 'Payment Date', 'Next Payment': 'Next Payment', 'Contacts': 'Contacts', 'Size (M²)': 'Size (M²)', 'Meter Cost(XAF)': 'Meter Cost(XAF)', 'Sign Cost(XAF)': 'Sign Cost(XAF)', 'Swap station material': 'Swap station material', 'Civil Work Cost(FCFA)': 'Civil Work Cost(FCFA)', 'Electrical Work Cost(FCFA)': 'Electrical Work Cost(FCFA)', 'Total Cost (FCFA)': 'Total Cost (FCFA)', 'Go-Live Date': 'Go-Live Date', 'Energy Meter Size (A)': 'Energy Meter Size (A)', 'Remarks': 'Remarks', });
lyr_PlannedMegabhubsDouala_3.set('fieldAliases', {'id': 'id', '# racks': '# racks', 'KVA': 'KVA', 'Site name': 'Site name', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_FuelstationsDoualaCameroon_4.set('fieldAliases', {'Station ID': 'Station ID', 'Station name': 'Station name', 'Company': 'Company', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Activesites_2.set('fieldImages', {'Station_ID': 'TextEdit', 'City': 'TextEdit', 'Cluster': 'TextEdit', 'Station Name': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Acquisition End': 'TextEdit', 'Civil End': 'TextEdit', 'Energy End': 'TextEdit', 'Equipment': 'CheckBox', 'Commissioning': 'CheckBox', 'Go Live': 'CheckBox', 'Installation Status': 'TextEdit', 'Progress (%)': 'TextEdit', 'Subcontractor': 'TextEdit', 'Landlord': 'TextEdit', 'Signed by': 'TextEdit', 'Land Duration(Year)': 'Range', 'Land Amount (FCFA/Year)': 'TextEdit', 'Payment Date': 'TextEdit', 'Next Payment': 'TextEdit', 'Contacts': 'TextEdit', 'Size (M²)': 'Range', 'Meter Cost(XAF)': 'TextEdit', 'Sign Cost(XAF)': 'TextEdit', 'Swap station material': 'TextEdit', 'Civil Work Cost(FCFA)': 'TextEdit', 'Electrical Work Cost(FCFA)': 'TextEdit', 'Total Cost (FCFA)': 'TextEdit', 'Go-Live Date': 'TextEdit', 'Energy Meter Size (A)': 'Range', 'Remarks': 'TextEdit', });
lyr_PlannedMegabhubsDouala_3.set('fieldImages', {'id': 'Range', '# racks': 'Range', 'KVA': 'Range', 'Site name': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_FuelstationsDoualaCameroon_4.set('fieldImages', {'Station ID': 'TextEdit', 'Station name': 'TextEdit', 'Company': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Activesites_2.set('fieldLabels', {'Station_ID': 'inline label - always visible', 'City': 'inline label - always visible', 'Cluster': 'no label', 'Station Name': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', 'Acquisition End': 'hidden field', 'Civil End': 'hidden field', 'Energy End': 'hidden field', 'Equipment': 'hidden field', 'Commissioning': 'hidden field', 'Go Live': 'hidden field', 'Installation Status': 'hidden field', 'Progress (%)': 'hidden field', 'Subcontractor': 'hidden field', 'Landlord': 'hidden field', 'Signed by': 'hidden field', 'Land Duration(Year)': 'hidden field', 'Land Amount (FCFA/Year)': 'hidden field', 'Payment Date': 'hidden field', 'Next Payment': 'hidden field', 'Contacts': 'hidden field', 'Size (M²)': 'hidden field', 'Meter Cost(XAF)': 'hidden field', 'Sign Cost(XAF)': 'hidden field', 'Swap station material': 'hidden field', 'Civil Work Cost(FCFA)': 'hidden field', 'Electrical Work Cost(FCFA)': 'hidden field', 'Total Cost (FCFA)': 'hidden field', 'Go-Live Date': 'hidden field', 'Energy Meter Size (A)': 'hidden field', 'Remarks': 'hidden field', });
lyr_PlannedMegabhubsDouala_3.set('fieldLabels', {'id': 'inline label - always visible', '# racks': 'inline label - always visible', 'KVA': 'inline label - always visible', 'Site name': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_FuelstationsDoualaCameroon_4.set('fieldLabels', {'Station ID': 'inline label - always visible', 'Station name': 'inline label - always visible', 'Company': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_FuelstationsDoualaCameroon_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});