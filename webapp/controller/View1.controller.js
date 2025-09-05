sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], (Controller,MessageToast,JSONModel,ResourceModel) => {
    "use strict";

    return Controller.extend("project3.controller.View1", {
        onInit(){
            const oData={
                rec:{ 
                    name: "world"
                }
            };
        const oModel= new JSONModel(oData);
        this.getView().setModel(oModel);
        const i18nModel = new ResourceModel({
            bundleName: "project3.controller.View1.i18n"
         });
         this.getView().setModel(i18nModel, "i18n");
        },
        onShowHello1() {
         // read msg from i18n model
         const oBundle = this.getView().getModel("i18n").getResourceBundle();
         const sRecipient = this.getView().getModel().getProperty("/recipient/name");
         const sMsg = oBundle.getText("helloMsg", [sRecipient]);

         // show message
         MessageToast.show(sMsg);},
        onShowHello(){
            MessageToast.show("modules");
        },
        on1ButtonPress() {
            alert("Hello World");
        },
        on2ButtonPress() {
            alert("Button 2 Pressed");
        }
    });
});