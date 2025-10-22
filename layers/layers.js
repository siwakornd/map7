var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_world_country__1 = new ol.format.GeoJSON();
var features_world_country__1 = format_world_country__1.readFeatures(json_world_country__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_world_country__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_world_country__1.addFeatures(features_world_country__1);
var lyr_world_country__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_world_country__1, 
                style: style_world_country__1,
                popuplayertitle: 'world_country_',
                interactive: true,
                title: '<img src="styles/legend/world_country__1.png" /> world_country_'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_world_country__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_world_country__1];
lyr_world_country__1.set('fieldAliases', {'country_code': 'country_code', 'latitude': 'latitude', 'longitude': 'longitude', 'country': 'country', 'usa_state_code': 'usa_state_code', 'usa_state_latitude': 'usa_state_latitude', 'usa_state_longitude': 'usa_state_longitude', 'usa_state': 'usa_state', });
lyr_world_country__1.set('fieldImages', {'country_code': '', 'latitude': '', 'longitude': '', 'country': '', 'usa_state_code': '', 'usa_state_latitude': '', 'usa_state_longitude': '', 'usa_state': '', });
lyr_world_country__1.set('fieldLabels', {'country_code': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'country': 'no label', 'usa_state_code': 'no label', 'usa_state_latitude': 'no label', 'usa_state_longitude': 'no label', 'usa_state': 'no label', });
lyr_world_country__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});