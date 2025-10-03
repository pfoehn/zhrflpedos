sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'ch.ethz.apps.sapui5.zhrflpedos',
            componentId: 'DocumentList',
            contextPath: '/Document'
        },
        CustomPageDefinitions
    );
});