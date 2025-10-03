sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'ch/ethz/apps/sapui5/zhrflpedos/test/integration/FirstJourney',
		'ch/ethz/apps/sapui5/zhrflpedos/test/integration/pages/DocumentList',
		'ch/ethz/apps/sapui5/zhrflpedos/test/integration/pages/DocumentObjectPage'
    ],
    function(JourneyRunner, opaJourney, DocumentList, DocumentObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('ch/ethz/apps/sapui5/zhrflpedos') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheDocumentList: DocumentList,
					onTheDocumentObjectPage: DocumentObjectPage
                }
            },
            opaJourney.run
        );
    }
);