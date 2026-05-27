sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"

], (Controller,JSONModel,Fragment,Filter,FilterOperator) => {
    "use strict"; 

    return Controller.extend("com.project2.zproject2.controller.view2", {
onInit() {
    var oValueHelpData = {
        Department: [
            { key: "IT", text: "Information Technology" },
            { key: "HR", text: "Human Resources" },
            { key: "FIN", text: "Finance" }
        ],
        Skill: [
            { key: "UI5", text: "SAPUI5" },
            { key: "ABAP", text: "ABAP" },
            { key: "CAP", text: "SAP CAP" }
        ],
        Country: [
            { key: "IN", text: "India" },
            { key: "US", text: "United States" },
            { key: "UK", text: "United Kingdom" }
        ]
    };

    var oModel = new JSONModel(oValueHelpData);
    this.getView().setModel(oModel, "vh");
},
    onPress: function()     {       //this.getOwnerComponent().getRouter().navTo("RouteMain")
    // }            history.go(-1)
        },
        onValueHelpRequest: function (oEvent) {

    // 1. Store which input opened value help
    this._oSelectedInput = oEvent.getSource();

    // 2. Get input id
    var sInputId = this._oSelectedInput.getId();

    // 3. Get value help model
    var oModel = this.getView().getModel("vh");

    // 4. Decide data based on clicked input
    if (sInputId.includes("idDept")) {
        oModel.setProperty("/currentValues", oModel.getProperty("/Department"));
    } 
    else if (sInputId.includes("idSkill")) {
        oModel.setProperty("/currentValues", oModel.getProperty("/Skill"));
    } 
    else if (sInputId.includes("idCountry")) {
        oModel.setProperty("/currentValues", oModel.getProperty("/Country"));
    }   

    if (!this._oValueHelpDialog) {

    Fragment.load({
        id: this.getView().getId(),
        name: "com.project2.zproject2.fragments.ValueHelp",
        controller: this
    }).then(function (oDialog) {

        this._oValueHelpDialog = oDialog;

        this.getView().addDependent(this._oValueHelpDialog);


        this._oValueHelpDialog.open();

    }.bind(this));

} else {
     this._oValueHelpDialog.getBinding("items").filter([]);
    this._oValueHelpDialog.open();
}
},
onValueHelpConfirm: function(oEvent){

    var oSelectedItem = oEvent.getParameter("selectedItem");

    if (oSelectedItem) {

        this._oSelectedInput.setValue(
            oSelectedItem.getTitle()
        );

    }

},
onValueHelpCancel: function(){

    this._oValueHelpDialog.close();
    

},
onValueHelpSearch: function (oEvent) {

    var sValue = oEvent.getParameter("value");
    var oFilter = new Filter(
        "text",
        FilterOperator.Contains,
        sValue
    );

    var oBinding = oEvent.getSource().getBinding("items");

       if (sValue) {
        oBinding.filter([oFilter]);
    } else {
        oBinding.filter([]);
    }
}
    });
});