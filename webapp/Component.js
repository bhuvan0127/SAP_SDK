sap.ui.define([
    "sap/ui/core/UIComponent",
    "project3/model/models",
    "sap/ui/model/json/JSONModel",
   "sap/ui/model/resource/ResourceModel"
], (UIComponent, models,JSONModel, ResourceModel) => {
    "use strict";

    return UIComponent.extend("project3.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },
        metadata : {
         "interfaces": ["sap.ui.core.IAsyncContentCreation"],
         "rootView": {
            "viewName": "project3.Component.view1",
            "type": "XML",
            "id": "app"
         }
      },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);
            const oData = {
            recipient : {
               name : "World"
            }
         };
         const oModel = new JSONModel(oData);
         this.setModel(oModel);

         // set i18n model
         const i18nModel = new ResourceModel({
            bundleName: "project3.Component.View1.i18n"
         });
         this.setModel(i18nModel, "i18n");

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});