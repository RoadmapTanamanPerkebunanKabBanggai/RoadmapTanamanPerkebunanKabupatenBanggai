var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_Satelite_1 = new ol.layer.Tile({
            'title': 'Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_ZonaFProgram3Kelembagaanbrandinglokal_2 = new ol.format.GeoJSON();
var features_ZonaFProgram3Kelembagaanbrandinglokal_2 = format_ZonaFProgram3Kelembagaanbrandinglokal_2.readFeatures(json_ZonaFProgram3Kelembagaanbrandinglokal_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaFProgram3Kelembagaanbrandinglokal_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaFProgram3Kelembagaanbrandinglokal_2.addFeatures(features_ZonaFProgram3Kelembagaanbrandinglokal_2);
var lyr_ZonaFProgram3Kelembagaanbrandinglokal_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaFProgram3Kelembagaanbrandinglokal_2, 
                style: style_ZonaFProgram3Kelembagaanbrandinglokal_2,
                popuplayertitle: 'Zona F - Program 3: Kelembagaan & branding lokal',
                interactive: true,
                title: '<img src="styles/legend/ZonaFProgram3Kelembagaanbrandinglokal_2.png" /> Zona F - Program 3: Kelembagaan & branding lokal'
            });
var format_ZonaFProgram2PeningkatanSDMpemudakota_3 = new ol.format.GeoJSON();
var features_ZonaFProgram2PeningkatanSDMpemudakota_3 = format_ZonaFProgram2PeningkatanSDMpemudakota_3.readFeatures(json_ZonaFProgram2PeningkatanSDMpemudakota_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaFProgram2PeningkatanSDMpemudakota_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaFProgram2PeningkatanSDMpemudakota_3.addFeatures(features_ZonaFProgram2PeningkatanSDMpemudakota_3);
var lyr_ZonaFProgram2PeningkatanSDMpemudakota_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaFProgram2PeningkatanSDMpemudakota_3, 
                style: style_ZonaFProgram2PeningkatanSDMpemudakota_3,
                popuplayertitle: 'Zona F - Program 2: Peningkatan SDM pemuda kota',
                interactive: true,
                title: '<img src="styles/legend/ZonaFProgram2PeningkatanSDMpemudakota_3.png" /> Zona F - Program 2: Peningkatan SDM pemuda kota'
            });
var format_ZonaFProgram1Pengembanganproduksegarolahanpremium_4 = new ol.format.GeoJSON();
var features_ZonaFProgram1Pengembanganproduksegarolahanpremium_4 = format_ZonaFProgram1Pengembanganproduksegarolahanpremium_4.readFeatures(json_ZonaFProgram1Pengembanganproduksegarolahanpremium_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaFProgram1Pengembanganproduksegarolahanpremium_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaFProgram1Pengembanganproduksegarolahanpremium_4.addFeatures(features_ZonaFProgram1Pengembanganproduksegarolahanpremium_4);
var lyr_ZonaFProgram1Pengembanganproduksegarolahanpremium_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaFProgram1Pengembanganproduksegarolahanpremium_4, 
                style: style_ZonaFProgram1Pengembanganproduksegarolahanpremium_4,
                popuplayertitle: 'Zona F - Program 1: Pengembangan produk segar/olahan premium',
                interactive: true,
                title: '<img src="styles/legend/ZonaFProgram1Pengembanganproduksegarolahanpremium_4.png" /> Zona F - Program 1: Pengembangan produk segar/olahan premium'
            });
var format_ZonaEProgram3Pelatihankelapakonservasi_5 = new ol.format.GeoJSON();
var features_ZonaEProgram3Pelatihankelapakonservasi_5 = format_ZonaEProgram3Pelatihankelapakonservasi_5.readFeatures(json_ZonaEProgram3Pelatihankelapakonservasi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaEProgram3Pelatihankelapakonservasi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaEProgram3Pelatihankelapakonservasi_5.addFeatures(features_ZonaEProgram3Pelatihankelapakonservasi_5);
var lyr_ZonaEProgram3Pelatihankelapakonservasi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaEProgram3Pelatihankelapakonservasi_5, 
                style: style_ZonaEProgram3Pelatihankelapakonservasi_5,
                popuplayertitle: 'Zona E - Program 3: Pelatihan kelapa konservasi',
                interactive: true,
                title: '<img src="styles/legend/ZonaEProgram3Pelatihankelapakonservasi_5.png" /> Zona E - Program 3: Pelatihan kelapa konservasi'
            });
var format_ZonaEProgram2Pemupukanorganikdilereng_6 = new ol.format.GeoJSON();
var features_ZonaEProgram2Pemupukanorganikdilereng_6 = format_ZonaEProgram2Pemupukanorganikdilereng_6.readFeatures(json_ZonaEProgram2Pemupukanorganikdilereng_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaEProgram2Pemupukanorganikdilereng_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaEProgram2Pemupukanorganikdilereng_6.addFeatures(features_ZonaEProgram2Pemupukanorganikdilereng_6);
var lyr_ZonaEProgram2Pemupukanorganikdilereng_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaEProgram2Pemupukanorganikdilereng_6, 
                style: style_ZonaEProgram2Pemupukanorganikdilereng_6,
                popuplayertitle: 'Zona E - Program 2: Pemupukan organik di lereng',
                interactive: true,
                title: '<img src="styles/legend/ZonaEProgram2Pemupukanorganikdilereng_6.png" /> Zona E - Program 2: Pemupukan organik di lereng'
            });
var format_ZonaEProgram1Penetapanblokkonservasikelapa_7 = new ol.format.GeoJSON();
var features_ZonaEProgram1Penetapanblokkonservasikelapa_7 = format_ZonaEProgram1Penetapanblokkonservasikelapa_7.readFeatures(json_ZonaEProgram1Penetapanblokkonservasikelapa_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaEProgram1Penetapanblokkonservasikelapa_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaEProgram1Penetapanblokkonservasikelapa_7.addFeatures(features_ZonaEProgram1Penetapanblokkonservasikelapa_7);
var lyr_ZonaEProgram1Penetapanblokkonservasikelapa_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaEProgram1Penetapanblokkonservasikelapa_7, 
                style: style_ZonaEProgram1Penetapanblokkonservasikelapa_7,
                popuplayertitle: 'Zona E - Program 1: Penetapan blok konservasi kelapa',
                interactive: true,
                title: '<img src="styles/legend/ZonaEProgram1Penetapanblokkonservasikelapa_7.png" /> Zona E - Program 1: Penetapan blok konservasi kelapa'
            });
var format_ZonaDProgram3Rumahkomposterintegrasibibit_8 = new ol.format.GeoJSON();
var features_ZonaDProgram3Rumahkomposterintegrasibibit_8 = format_ZonaDProgram3Rumahkomposterintegrasibibit_8.readFeatures(json_ZonaDProgram3Rumahkomposterintegrasibibit_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaDProgram3Rumahkomposterintegrasibibit_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaDProgram3Rumahkomposterintegrasibibit_8.addFeatures(features_ZonaDProgram3Rumahkomposterintegrasibibit_8);
var lyr_ZonaDProgram3Rumahkomposterintegrasibibit_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaDProgram3Rumahkomposterintegrasibibit_8, 
                style: style_ZonaDProgram3Rumahkomposterintegrasibibit_8,
                popuplayertitle: 'Zona D - Program 3: Rumah kompos terintegrasi bibit',
                interactive: true,
                title: '<img src="styles/legend/ZonaDProgram3Rumahkomposterintegrasibibit_8.png" /> Zona D - Program 3: Rumah kompos terintegrasi bibit'
            });
var format_ZonaDProgram2Sekolahlapangbudidaya_9 = new ol.format.GeoJSON();
var features_ZonaDProgram2Sekolahlapangbudidaya_9 = format_ZonaDProgram2Sekolahlapangbudidaya_9.readFeatures(json_ZonaDProgram2Sekolahlapangbudidaya_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaDProgram2Sekolahlapangbudidaya_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaDProgram2Sekolahlapangbudidaya_9.addFeatures(features_ZonaDProgram2Sekolahlapangbudidaya_9);
var lyr_ZonaDProgram2Sekolahlapangbudidaya_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaDProgram2Sekolahlapangbudidaya_9, 
                style: style_ZonaDProgram2Sekolahlapangbudidaya_9,
                popuplayertitle: 'Zona D - Program 2: Sekolah lapang budidaya',
                interactive: true,
                title: '<img src="styles/legend/ZonaDProgram2Sekolahlapangbudidaya_9.png" /> Zona D - Program 2: Sekolah lapang budidaya'
            });
var format_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10 = new ol.format.GeoJSON();
var features_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10 = format_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10.readFeatures(json_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10.addFeatures(features_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10);
var lyr_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10, 
                style: style_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10,
                popuplayertitle: 'Zona D - Program 1: Pendirian pusat bibit/demplot kelapa',
                interactive: true,
                title: '<img src="styles/legend/ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10.png" /> Zona D - Program 1: Pendirian pusat bibit/demplot kelapa'
            });
var format_ZonaCProgram3Monitoringvolumekeluarzona_11 = new ol.format.GeoJSON();
var features_ZonaCProgram3Monitoringvolumekeluarzona_11 = format_ZonaCProgram3Monitoringvolumekeluarzona_11.readFeatures(json_ZonaCProgram3Monitoringvolumekeluarzona_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaCProgram3Monitoringvolumekeluarzona_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaCProgram3Monitoringvolumekeluarzona_11.addFeatures(features_ZonaCProgram3Monitoringvolumekeluarzona_11);
var lyr_ZonaCProgram3Monitoringvolumekeluarzona_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaCProgram3Monitoringvolumekeluarzona_11, 
                style: style_ZonaCProgram3Monitoringvolumekeluarzona_11,
                popuplayertitle: 'Zona C - Program 3: Monitoring volume keluar zona',
                interactive: true,
                title: '<img src="styles/legend/ZonaCProgram3Monitoringvolumekeluarzona_11.png" /> Zona C - Program 3: Monitoring volume keluar zona'
            });
var format_ZonaCProgram2Penempatanfasilitaspengumpulan_12 = new ol.format.GeoJSON();
var features_ZonaCProgram2Penempatanfasilitaspengumpulan_12 = format_ZonaCProgram2Penempatanfasilitaspengumpulan_12.readFeatures(json_ZonaCProgram2Penempatanfasilitaspengumpulan_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaCProgram2Penempatanfasilitaspengumpulan_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaCProgram2Penempatanfasilitaspengumpulan_12.addFeatures(features_ZonaCProgram2Penempatanfasilitaspengumpulan_12);
var lyr_ZonaCProgram2Penempatanfasilitaspengumpulan_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaCProgram2Penempatanfasilitaspengumpulan_12, 
                style: style_ZonaCProgram2Penempatanfasilitaspengumpulan_12,
                popuplayertitle: 'Zona C - Program 2: Penempatan fasilitas pengumpulan',
                interactive: true,
                title: '<img src="styles/legend/ZonaCProgram2Penempatanfasilitaspengumpulan_12.png" /> Zona C - Program 2: Penempatan fasilitas pengumpulan'
            });
var format_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13 = new ol.format.GeoJSON();
var features_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13 = format_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13.readFeatures(json_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13.addFeatures(features_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13);
var lyr_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13, 
                style: style_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13,
                popuplayertitle: 'Zona C - Program 1: Perbaikan jalan kebun–UPH (last-mile)',
                interactive: true,
                title: '<img src="styles/legend/ZonaCProgram1PerbaikanjalankebunUPHlastmile_13.png" /> Zona C - Program 1: Perbaikan jalan kebun–UPH (last-mile)'
            });
var format_ZonaBProgram4Subsidipupukorganikrumahkompos_14 = new ol.format.GeoJSON();
var features_ZonaBProgram4Subsidipupukorganikrumahkompos_14 = format_ZonaBProgram4Subsidipupukorganikrumahkompos_14.readFeatures(json_ZonaBProgram4Subsidipupukorganikrumahkompos_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaBProgram4Subsidipupukorganikrumahkompos_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaBProgram4Subsidipupukorganikrumahkompos_14.addFeatures(features_ZonaBProgram4Subsidipupukorganikrumahkompos_14);
var lyr_ZonaBProgram4Subsidipupukorganikrumahkompos_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaBProgram4Subsidipupukorganikrumahkompos_14, 
                style: style_ZonaBProgram4Subsidipupukorganikrumahkompos_14,
                popuplayertitle: 'Zona B - Program 4: Subsidi pupuk organik & rumah kompos',
                interactive: true,
                title: '<img src="styles/legend/ZonaBProgram4Subsidipupukorganikrumahkompos_14.png" /> Zona B - Program 4: Subsidi pupuk organik & rumah kompos'
            });
var format_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15 = new ol.format.GeoJSON();
var features_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15 = format_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15.readFeatures(json_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15.addFeatures(features_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15);
var lyr_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15, 
                style: style_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15,
                popuplayertitle: 'Zona B - Program 3: Program peningkatan produktivitas (SL, pemupukan)',
                interactive: true,
                title: '<img src="styles/legend/ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15.png" /> Zona B - Program 3: Program peningkatan produktivitas (SL, pemupukan)'
            });
var format_ZonaBProgram2Peremajaanmassalbertahap_16 = new ol.format.GeoJSON();
var features_ZonaBProgram2Peremajaanmassalbertahap_16 = format_ZonaBProgram2Peremajaanmassalbertahap_16.readFeatures(json_ZonaBProgram2Peremajaanmassalbertahap_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaBProgram2Peremajaanmassalbertahap_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaBProgram2Peremajaanmassalbertahap_16.addFeatures(features_ZonaBProgram2Peremajaanmassalbertahap_16);
var lyr_ZonaBProgram2Peremajaanmassalbertahap_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaBProgram2Peremajaanmassalbertahap_16, 
                style: style_ZonaBProgram2Peremajaanmassalbertahap_16,
                popuplayertitle: 'Zona B - Program 2: Peremajaan massal bertahap',
                interactive: true,
                title: '<img src="styles/legend/ZonaBProgram2Peremajaanmassalbertahap_16.png" /> Zona B - Program 2: Peremajaan massal bertahap'
            });
var format_ZonaBProgram1Sensusauditblokkebuntua_17 = new ol.format.GeoJSON();
var features_ZonaBProgram1Sensusauditblokkebuntua_17 = format_ZonaBProgram1Sensusauditblokkebuntua_17.readFeatures(json_ZonaBProgram1Sensusauditblokkebuntua_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaBProgram1Sensusauditblokkebuntua_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaBProgram1Sensusauditblokkebuntua_17.addFeatures(features_ZonaBProgram1Sensusauditblokkebuntua_17);
var lyr_ZonaBProgram1Sensusauditblokkebuntua_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaBProgram1Sensusauditblokkebuntua_17, 
                style: style_ZonaBProgram1Sensusauditblokkebuntua_17,
                popuplayertitle: 'Zona B - Program 1: Sensus & audit blok kebun tua',
                interactive: true,
                title: '<img src="styles/legend/ZonaBProgram1Sensusauditblokkebuntua_17.png" /> Zona B - Program 1: Sensus & audit blok kebun tua'
            });
var format_ZonaAProgram4Subsidipupukorganikrumahkompos_18 = new ol.format.GeoJSON();
var features_ZonaAProgram4Subsidipupukorganikrumahkompos_18 = format_ZonaAProgram4Subsidipupukorganikrumahkompos_18.readFeatures(json_ZonaAProgram4Subsidipupukorganikrumahkompos_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaAProgram4Subsidipupukorganikrumahkompos_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaAProgram4Subsidipupukorganikrumahkompos_18.addFeatures(features_ZonaAProgram4Subsidipupukorganikrumahkompos_18);
var lyr_ZonaAProgram4Subsidipupukorganikrumahkompos_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaAProgram4Subsidipupukorganikrumahkompos_18, 
                style: style_ZonaAProgram4Subsidipupukorganikrumahkompos_18,
                popuplayertitle: 'Zona A - Program 4: Subsidi pupuk organik & rumah kompos',
                interactive: true,
                title: '<img src="styles/legend/ZonaAProgram4Subsidipupukorganikrumahkompos_18.png" /> Zona A - Program 4: Subsidi pupuk organik & rumah kompos'
            });
var format_ZonaAProgram3Penguatankelembagaanpetani_19 = new ol.format.GeoJSON();
var features_ZonaAProgram3Penguatankelembagaanpetani_19 = format_ZonaAProgram3Penguatankelembagaanpetani_19.readFeatures(json_ZonaAProgram3Penguatankelembagaanpetani_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaAProgram3Penguatankelembagaanpetani_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaAProgram3Penguatankelembagaanpetani_19.addFeatures(features_ZonaAProgram3Penguatankelembagaanpetani_19);
var lyr_ZonaAProgram3Penguatankelembagaanpetani_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaAProgram3Penguatankelembagaanpetani_19, 
                style: style_ZonaAProgram3Penguatankelembagaanpetani_19,
                popuplayertitle: 'Zona A - Program 3: Penguatan kelembagaan petani',
                interactive: true,
                title: '<img src="styles/legend/ZonaAProgram3Penguatankelembagaanpetani_19.png" /> Zona A - Program 3: Penguatan kelembagaan petani'
            });
var format_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20 = new ol.format.GeoJSON();
var features_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20 = format_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20.readFeatures(json_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20.addFeatures(features_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20);
var lyr_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20, 
                style: style_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20,
                popuplayertitle: 'Zona A - Program 2: Pascapanen & hilirisasi (UPH, pengering, sortasi)',
                interactive: true,
                title: '<img src="styles/legend/ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20.png" /> Zona A - Program 2: Pascapanen & hilirisasi (UPH, pengering, sortasi)'
            });
var format_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21 = new ol.format.GeoJSON();
var features_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21 = format_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21.readFeatures(json_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21.addFeatures(features_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21);
var lyr_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21, 
                style: style_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21,
                popuplayertitle: 'Zona A - Program 1: Peremajaan & intensifikasi kebun kelapa',
                interactive: true,
                title: '<img src="styles/legend/ZonaAProgram1Peremajaanintensifikasikebunkelapa_21.png" /> Zona A - Program 1: Peremajaan & intensifikasi kebun kelapa'
            });
var format_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22 = new ol.format.GeoJSON();
var features_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22 = format_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22.readFeatures(json_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22.addFeatures(features_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22);
var lyr_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22, 
                style: style_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22,
                popuplayertitle: 'Luas Kelas Kesesuain Lahan Potensial untuk Tanaman Kelapa  (Ha)',
                interactive: true,
                title: '<img src="styles/legend/LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22.png" /> Luas Kelas Kesesuain Lahan Potensial untuk Tanaman Kelapa  (Ha)'
            });
var format_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23 = new ol.format.GeoJSON();
var features_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23 = format_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23.readFeatures(json_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23.addFeatures(features_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23);
var lyr_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23, 
                style: style_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23,
                popuplayertitle: 'Luas Kelas Kesesuain Lahan Aktual untuk Tanaman Kelapa (Ha)',
                interactive: true,
                title: '<img src="styles/legend/LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23.png" /> Luas Kelas Kesesuain Lahan Aktual untuk Tanaman Kelapa (Ha)'
            });
var format_LuasLahanPerkebunanKelapanHa_24 = new ol.format.GeoJSON();
var features_LuasLahanPerkebunanKelapanHa_24 = format_LuasLahanPerkebunanKelapanHa_24.readFeatures(json_LuasLahanPerkebunanKelapanHa_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LuasLahanPerkebunanKelapanHa_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LuasLahanPerkebunanKelapanHa_24.addFeatures(features_LuasLahanPerkebunanKelapanHa_24);
var lyr_LuasLahanPerkebunanKelapanHa_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LuasLahanPerkebunanKelapanHa_24, 
                style: style_LuasLahanPerkebunanKelapanHa_24,
                popuplayertitle: 'Luas Lahan Perkebunan Kelapan (Ha)',
                interactive: true,
                title: '<img src="styles/legend/LuasLahanPerkebunanKelapanHa_24.png" /> Luas Lahan Perkebunan Kelapan (Ha)'
            });
var format_ProduktivitasPerkebunanKelapanKgHa_25 = new ol.format.GeoJSON();
var features_ProduktivitasPerkebunanKelapanKgHa_25 = format_ProduktivitasPerkebunanKelapanKgHa_25.readFeatures(json_ProduktivitasPerkebunanKelapanKgHa_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProduktivitasPerkebunanKelapanKgHa_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProduktivitasPerkebunanKelapanKgHa_25.addFeatures(features_ProduktivitasPerkebunanKelapanKgHa_25);
var lyr_ProduktivitasPerkebunanKelapanKgHa_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProduktivitasPerkebunanKelapanKgHa_25, 
                style: style_ProduktivitasPerkebunanKelapanKgHa_25,
                popuplayertitle: 'Produktivitas Perkebunan Kelapan (Kg/Ha)',
                interactive: true,
                title: '<img src="styles/legend/ProduktivitasPerkebunanKelapanKgHa_25.png" /> Produktivitas Perkebunan Kelapan (Kg/Ha)'
            });
var format_ProduksiPerkebunanKelapaKg_26 = new ol.format.GeoJSON();
var features_ProduksiPerkebunanKelapaKg_26 = format_ProduksiPerkebunanKelapaKg_26.readFeatures(json_ProduksiPerkebunanKelapaKg_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProduksiPerkebunanKelapaKg_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProduksiPerkebunanKelapaKg_26.addFeatures(features_ProduksiPerkebunanKelapaKg_26);
var lyr_ProduksiPerkebunanKelapaKg_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProduksiPerkebunanKelapaKg_26, 
                style: style_ProduksiPerkebunanKelapaKg_26,
                popuplayertitle: 'Produksi Perkebunan Kelapa (Kg)',
                interactive: true,
                title: '<img src="styles/legend/ProduksiPerkebunanKelapaKg_26.png" /> Produksi Perkebunan Kelapa (Kg)'
            });
var format_LuasperJenisTanahHa_27 = new ol.format.GeoJSON();
var features_LuasperJenisTanahHa_27 = format_LuasperJenisTanahHa_27.readFeatures(json_LuasperJenisTanahHa_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LuasperJenisTanahHa_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LuasperJenisTanahHa_27.addFeatures(features_LuasperJenisTanahHa_27);
var lyr_LuasperJenisTanahHa_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LuasperJenisTanahHa_27, 
                style: style_LuasperJenisTanahHa_27,
                popuplayertitle: 'Luas per Jenis Tanah (Ha)',
                interactive: true,
                title: '<img src="styles/legend/LuasperJenisTanahHa_27.png" /> Luas per Jenis Tanah (Ha)'
            });
var format_LuasperKemiringanLerengHa_28 = new ol.format.GeoJSON();
var features_LuasperKemiringanLerengHa_28 = format_LuasperKemiringanLerengHa_28.readFeatures(json_LuasperKemiringanLerengHa_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LuasperKemiringanLerengHa_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LuasperKemiringanLerengHa_28.addFeatures(features_LuasperKemiringanLerengHa_28);
var lyr_LuasperKemiringanLerengHa_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LuasperKemiringanLerengHa_28, 
                style: style_LuasperKemiringanLerengHa_28,
                popuplayertitle: 'Luas per Kemiringan Lereng (Ha)',
                interactive: true,
                title: '<img src="styles/legend/LuasperKemiringanLerengHa_28.png" /> Luas per Kemiringan Lereng (Ha)'
            });
var format_Kecamatan_29 = new ol.format.GeoJSON();
var features_Kecamatan_29 = format_Kecamatan_29.readFeatures(json_Kecamatan_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kecamatan_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kecamatan_29.addFeatures(features_Kecamatan_29);
var lyr_Kecamatan_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kecamatan_29, 
                style: style_Kecamatan_29,
                popuplayertitle: 'Kecamatan',
                interactive: true,
    title: 'Kecamatan<br />\
    <img src="styles/legend/Kecamatan_29_0.png" /> Balantak<br />\
    <img src="styles/legend/Kecamatan_29_1.png" /> Balantak Utara<br />\
    <img src="styles/legend/Kecamatan_29_2.png" /> Balantakselatan<br />\
    <img src="styles/legend/Kecamatan_29_3.png" /> Batui<br />\
    <img src="styles/legend/Kecamatan_29_4.png" /> Batui Selatan<br />\
    <img src="styles/legend/Kecamatan_29_5.png" /> Bualemo<br />\
    <img src="styles/legend/Kecamatan_29_6.png" /> Bunta<br />\
    <img src="styles/legend/Kecamatan_29_7.png" /> Kintom<br />\
    <img src="styles/legend/Kecamatan_29_8.png" /> Lamala<br />\
    <img src="styles/legend/Kecamatan_29_9.png" /> Lobu<br />\
    <img src="styles/legend/Kecamatan_29_10.png" /> Luwuk<br />\
    <img src="styles/legend/Kecamatan_29_11.png" /> Luwuk Selatan<br />\
    <img src="styles/legend/Kecamatan_29_12.png" /> Luwuk Timur<br />\
    <img src="styles/legend/Kecamatan_29_13.png" /> Luwuk Utara<br />\
    <img src="styles/legend/Kecamatan_29_14.png" /> Mantoh<br />\
    <img src="styles/legend/Kecamatan_29_15.png" /> Masama<br />\
    <img src="styles/legend/Kecamatan_29_16.png" /> Moilong<br />\
    <img src="styles/legend/Kecamatan_29_17.png" /> Nambo<br />\
    <img src="styles/legend/Kecamatan_29_18.png" /> Nuhon<br />\
    <img src="styles/legend/Kecamatan_29_19.png" /> Pagimana<br />\
    <img src="styles/legend/Kecamatan_29_20.png" /> Simpangraya<br />\
    <img src="styles/legend/Kecamatan_29_21.png" /> Toili<br />\
    <img src="styles/legend/Kecamatan_29_22.png" /> Toili Barat<br />\
    <img src="styles/legend/Kecamatan_29_23.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Satelite_1.setVisible(true);lyr_ZonaFProgram3Kelembagaanbrandinglokal_2.setVisible(true);lyr_ZonaFProgram2PeningkatanSDMpemudakota_3.setVisible(true);lyr_ZonaFProgram1Pengembanganproduksegarolahanpremium_4.setVisible(true);lyr_ZonaEProgram3Pelatihankelapakonservasi_5.setVisible(true);lyr_ZonaEProgram2Pemupukanorganikdilereng_6.setVisible(true);lyr_ZonaEProgram1Penetapanblokkonservasikelapa_7.setVisible(true);lyr_ZonaDProgram3Rumahkomposterintegrasibibit_8.setVisible(true);lyr_ZonaDProgram2Sekolahlapangbudidaya_9.setVisible(true);lyr_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10.setVisible(true);lyr_ZonaCProgram3Monitoringvolumekeluarzona_11.setVisible(true);lyr_ZonaCProgram2Penempatanfasilitaspengumpulan_12.setVisible(true);lyr_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13.setVisible(true);lyr_ZonaBProgram4Subsidipupukorganikrumahkompos_14.setVisible(true);lyr_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15.setVisible(true);lyr_ZonaBProgram2Peremajaanmassalbertahap_16.setVisible(true);lyr_ZonaBProgram1Sensusauditblokkebuntua_17.setVisible(true);lyr_ZonaAProgram4Subsidipupukorganikrumahkompos_18.setVisible(true);lyr_ZonaAProgram3Penguatankelembagaanpetani_19.setVisible(true);lyr_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20.setVisible(true);lyr_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21.setVisible(true);lyr_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22.setVisible(true);lyr_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23.setVisible(true);lyr_LuasLahanPerkebunanKelapanHa_24.setVisible(true);lyr_ProduktivitasPerkebunanKelapanKgHa_25.setVisible(true);lyr_ProduksiPerkebunanKelapaKg_26.setVisible(true);lyr_LuasperJenisTanahHa_27.setVisible(true);lyr_LuasperKemiringanLerengHa_28.setVisible(true);lyr_Kecamatan_29.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Satelite_1,lyr_ZonaFProgram3Kelembagaanbrandinglokal_2,lyr_ZonaFProgram2PeningkatanSDMpemudakota_3,lyr_ZonaFProgram1Pengembanganproduksegarolahanpremium_4,lyr_ZonaEProgram3Pelatihankelapakonservasi_5,lyr_ZonaEProgram2Pemupukanorganikdilereng_6,lyr_ZonaEProgram1Penetapanblokkonservasikelapa_7,lyr_ZonaDProgram3Rumahkomposterintegrasibibit_8,lyr_ZonaDProgram2Sekolahlapangbudidaya_9,lyr_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10,lyr_ZonaCProgram3Monitoringvolumekeluarzona_11,lyr_ZonaCProgram2Penempatanfasilitaspengumpulan_12,lyr_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13,lyr_ZonaBProgram4Subsidipupukorganikrumahkompos_14,lyr_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15,lyr_ZonaBProgram2Peremajaanmassalbertahap_16,lyr_ZonaBProgram1Sensusauditblokkebuntua_17,lyr_ZonaAProgram4Subsidipupukorganikrumahkompos_18,lyr_ZonaAProgram3Penguatankelembagaanpetani_19,lyr_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20,lyr_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21,lyr_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22,lyr_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23,lyr_LuasLahanPerkebunanKelapanHa_24,lyr_ProduktivitasPerkebunanKelapanKgHa_25,lyr_ProduksiPerkebunanKelapaKg_26,lyr_LuasperJenisTanahHa_27,lyr_LuasperKemiringanLerengHa_28,lyr_Kecamatan_29];
lyr_ZonaFProgram3Kelembagaanbrandinglokal_2.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaFProgram2PeningkatanSDMpemudakota_3.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaFProgram1Pengembanganproduksegarolahanpremium_4.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaEProgram3Pelatihankelapakonservasi_5.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaEProgram2Pemupukanorganikdilereng_6.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaEProgram1Penetapanblokkonservasikelapa_7.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaDProgram3Rumahkomposterintegrasibibit_8.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaDProgram2Sekolahlapangbudidaya_9.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaCProgram3Monitoringvolumekeluarzona_11.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaCProgram2Penempatanfasilitaspengumpulan_12.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaBProgram4Subsidipupukorganikrumahkompos_14.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaBProgram2Peremajaanmassalbertahap_16.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaBProgram1Sensusauditblokkebuntua_17.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaAProgram4Subsidipupukorganikrumahkompos_18.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaAProgram3Penguatankelembagaanpetani_19.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21.set('fieldAliases', {'Zona': 'Zona', '2026': '2026', '2027': '2027', '2028': '2028', '2029': '2029', '2030': '2030', });
lyr_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'S1': 'Sangat Sesuai', 'S2': 'Cukup Sesuai', 'S3': 'Sesuai Marjinal', 'N': 'Tidak Sesuai', });
lyr_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'S1': 'Sangat Sesuai', 'S2': 'Cukup Sesuai', 'S3': 'Sesuai Marjinal', 'N': 'Tidak Sesuai', });
lyr_LuasLahanPerkebunanKelapanHa_24.set('fieldAliases', {'Kecamatan': 'Kecamatan', '2019': '2019', '2020': '2020', '2021': '2021', '2022': '2022', '2023': '2023', '2024': '2024', });
lyr_ProduktivitasPerkebunanKelapanKgHa_25.set('fieldAliases', {'Kecamatan': 'Kecamatan', '2019': '2019', '2020': '2020', '2021': '2021', '2022': '2022', '2023': '2023', '2024': '2024', });
lyr_ProduksiPerkebunanKelapaKg_26.set('fieldAliases', {'2019': '2019', '2020': '2020', '2021': '2021', '2022': '2022', '2023': '2023', '2024': '2024', 'Kecamatan': 'Kecamatan', });
lyr_LuasperJenisTanahHa_27.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'A_Acrudox': 'Anionic Acrudox', 'F_Endoaque': 'Fluventic Endoaquepts', 'L_Eutrudep': 'Lithic Eutrudepts', 'L_Hapludol': 'Lithic Hapludolls', 'L_Haprendo': 'Lithic Haprendolls', 'O_Dystrude': 'Oxic Dystrudepts', 'T_Dystrude': 'Typic Dystrudepts', 'T_Endoaque': 'Typic Endoaquepts', 'T_Eutrudep': 'Typic Eutrudepts', 'T_Eutrudox': 'Typic Eutrudox', 'T_Hapludal': 'Typic Hapludalfs', 'T_Hapludox': 'Typic Hapludox', 'T_Haprendo': 'Typic Haprendolls', 'T_Hapludul': 'Typic Hapludults', 'T_Kandiudu': 'Typic Kandiudults', });
lyr_LuasperKemiringanLerengHa_28.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'Datar': 'Datar', 'Landai': 'Landai', 'Agak_Curam': 'Agak Curam', 'Curam': 'Curam', 'Sngt_Curam': 'Sangat Curam', });
lyr_Kecamatan_29.set('fieldAliases', {'Kecamatan': 'Kecamatan', });
lyr_ZonaFProgram3Kelembagaanbrandinglokal_2.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaFProgram2PeningkatanSDMpemudakota_3.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaFProgram1Pengembanganproduksegarolahanpremium_4.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaEProgram3Pelatihankelapakonservasi_5.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaEProgram2Pemupukanorganikdilereng_6.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaEProgram1Penetapanblokkonservasikelapa_7.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaDProgram3Rumahkomposterintegrasibibit_8.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaDProgram2Sekolahlapangbudidaya_9.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaCProgram3Monitoringvolumekeluarzona_11.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaCProgram2Penempatanfasilitaspengumpulan_12.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaBProgram4Subsidipupukorganikrumahkompos_14.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaBProgram2Peremajaanmassalbertahap_16.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaBProgram1Sensusauditblokkebuntua_17.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaAProgram4Subsidipupukorganikrumahkompos_18.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaAProgram3Penguatankelembagaanpetani_19.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21.set('fieldImages', {'Zona': 'TextEdit', '2026': 'TextEdit', '2027': 'TextEdit', '2028': 'TextEdit', '2029': 'TextEdit', '2030': 'TextEdit', });
lyr_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22.set('fieldImages', {'Kecamatan': 'TextEdit', 'S1': 'TextEdit', 'S2': 'TextEdit', 'S3': 'TextEdit', 'N': 'TextEdit', });
lyr_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23.set('fieldImages', {'Kecamatan': 'TextEdit', 'S1': 'TextEdit', 'S2': 'TextEdit', 'S3': 'TextEdit', 'N': 'TextEdit', });
lyr_LuasLahanPerkebunanKelapanHa_24.set('fieldImages', {'Kecamatan': 'TextEdit', '2019': 'TextEdit', '2020': 'TextEdit', '2021': 'TextEdit', '2022': 'TextEdit', '2023': 'TextEdit', '2024': 'TextEdit', });
lyr_ProduktivitasPerkebunanKelapanKgHa_25.set('fieldImages', {'Kecamatan': 'TextEdit', '2019': 'TextEdit', '2020': 'TextEdit', '2021': 'TextEdit', '2022': 'TextEdit', '2023': 'TextEdit', '2024': 'TextEdit', });
lyr_ProduksiPerkebunanKelapaKg_26.set('fieldImages', {'2019': 'TextEdit', '2020': 'TextEdit', '2021': 'TextEdit', '2022': 'TextEdit', '2023': 'TextEdit', '2024': 'TextEdit', 'Kecamatan': 'TextEdit', });
lyr_LuasperJenisTanahHa_27.set('fieldImages', {'Kecamatan': 'TextEdit', 'A_Acrudox': 'TextEdit', 'F_Endoaque': 'TextEdit', 'L_Eutrudep': 'TextEdit', 'L_Hapludol': 'TextEdit', 'L_Haprendo': 'TextEdit', 'O_Dystrude': 'TextEdit', 'T_Dystrude': 'TextEdit', 'T_Endoaque': 'TextEdit', 'T_Eutrudep': 'TextEdit', 'T_Eutrudox': 'TextEdit', 'T_Hapludal': 'TextEdit', 'T_Hapludox': 'TextEdit', 'T_Haprendo': 'TextEdit', 'T_Hapludul': 'TextEdit', 'T_Kandiudu': 'TextEdit', });
lyr_LuasperKemiringanLerengHa_28.set('fieldImages', {'Kecamatan': 'TextEdit', 'Datar': 'TextEdit', 'Landai': 'TextEdit', 'Agak_Curam': 'TextEdit', 'Curam': 'TextEdit', 'Sngt_Curam': 'TextEdit', });
lyr_Kecamatan_29.set('fieldImages', {'Kecamatan': 'TextEdit', });
lyr_ZonaFProgram3Kelembagaanbrandinglokal_2.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaFProgram2PeningkatanSDMpemudakota_3.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaFProgram1Pengembanganproduksegarolahanpremium_4.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaEProgram3Pelatihankelapakonservasi_5.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaEProgram2Pemupukanorganikdilereng_6.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaEProgram1Penetapanblokkonservasikelapa_7.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'no label', });
lyr_ZonaDProgram3Rumahkomposterintegrasibibit_8.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaDProgram2Sekolahlapangbudidaya_9.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaDProgram1Pendirianpusatbibitdemplotkelapa_10.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaCProgram3Monitoringvolumekeluarzona_11.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaCProgram2Penempatanfasilitaspengumpulan_12.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaCProgram1PerbaikanjalankebunUPHlastmile_13.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaBProgram4Subsidipupukorganikrumahkompos_14.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaBProgram3ProgrampeningkatanproduktivitasSLpemupukan_15.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaBProgram2Peremajaanmassalbertahap_16.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaBProgram1Sensusauditblokkebuntua_17.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaAProgram4Subsidipupukorganikrumahkompos_18.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaAProgram3Penguatankelembagaanpetani_19.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaAProgram2PascapanenhilirisasiUPHpengeringsortasi_20.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_ZonaAProgram1Peremajaanintensifikasikebunkelapa_21.set('fieldLabels', {'Zona': 'hidden field', '2026': 'inline label - always visible', '2027': 'inline label - always visible', '2028': 'inline label - always visible', '2029': 'inline label - always visible', '2030': 'inline label - always visible', });
lyr_LuasKelasKesesuainLahanPotensialuntukTanamanKelapaHa_22.set('fieldLabels', {'Kecamatan': 'hidden field', 'S1': 'inline label - always visible', 'S2': 'inline label - always visible', 'S3': 'inline label - always visible', 'N': 'inline label - always visible', });
lyr_LuasKelasKesesuainLahanAktualuntukTanamanKelapaHa_23.set('fieldLabels', {'Kecamatan': 'hidden field', 'S1': 'inline label - always visible', 'S2': 'inline label - always visible', 'S3': 'inline label - always visible', 'N': 'inline label - always visible', });
lyr_LuasLahanPerkebunanKelapanHa_24.set('fieldLabels', {'Kecamatan': 'hidden field', '2019': 'inline label - always visible', '2020': 'inline label - always visible', '2021': 'inline label - always visible', '2022': 'inline label - always visible', '2023': 'inline label - always visible', '2024': 'inline label - always visible', });
lyr_ProduktivitasPerkebunanKelapanKgHa_25.set('fieldLabels', {'Kecamatan': 'hidden field', '2019': 'inline label - always visible', '2020': 'inline label - always visible', '2021': 'inline label - always visible', '2022': 'inline label - always visible', '2023': 'inline label - always visible', '2024': 'inline label - always visible', });
lyr_ProduksiPerkebunanKelapaKg_26.set('fieldLabels', {'2019': 'inline label - always visible', '2020': 'inline label - always visible', '2021': 'inline label - always visible', '2022': 'inline label - always visible', '2023': 'inline label - always visible', '2024': 'inline label - always visible', 'Kecamatan': 'hidden field', });
lyr_LuasperJenisTanahHa_27.set('fieldLabels', {'Kecamatan': 'hidden field', 'A_Acrudox': 'inline label - always visible', 'F_Endoaque': 'inline label - always visible', 'L_Eutrudep': 'inline label - always visible', 'L_Hapludol': 'inline label - always visible', 'L_Haprendo': 'inline label - always visible', 'O_Dystrude': 'inline label - always visible', 'T_Dystrude': 'inline label - always visible', 'T_Endoaque': 'inline label - always visible', 'T_Eutrudep': 'inline label - always visible', 'T_Eutrudox': 'inline label - always visible', 'T_Hapludal': 'inline label - always visible', 'T_Hapludox': 'inline label - always visible', 'T_Haprendo': 'inline label - always visible', 'T_Hapludul': 'inline label - always visible', 'T_Kandiudu': 'inline label - always visible', });
lyr_LuasperKemiringanLerengHa_28.set('fieldLabels', {'Kecamatan': 'hidden field', 'Datar': 'inline label - visible with data', 'Landai': 'inline label - always visible', 'Agak_Curam': 'inline label - always visible', 'Curam': 'inline label - always visible', 'Sngt_Curam': 'inline label - always visible', });
lyr_Kecamatan_29.set('fieldLabels', {'Kecamatan': 'no label', });
lyr_Kecamatan_29.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});