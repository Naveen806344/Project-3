sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment"

], (Controller,JSONModel,Fragment) => {
    "use strict"; 

    return Controller.extend("com.project2.zproject2.controller.Main", {
        onInit() {
            var oData={
                "name":"henry",
                "age":"22"
            }

            var oTableData={
                productDetails:[
                    {
                        prodNo:"12345",
                        prodQty:40,
                        prodColour:"Blue"
                    },
                    {
                        prodNo:"678910",
                        prodQty:50,
                        prodColour:"Red"
                    },
                    {
                        prodNo:"111213",
                        prodQty:50,
                        prodColour:"Green"
                    }
                    
                ]
            }

            var oSimpleFormData={
                empName:"Henry",
                empID: "5000",
                loc:"Australia"
            }

                 var oData2 = {
                employees: [
                    {
                        empId: "E101",
                        empName: "Naveen",
                        dept: "ABAP",
                        city: "Hyderabad"
                    },
                    {
                        empId: "E102",
                        empName: "Praveen",
                        dept: "UI5",
                        city: "Bangalore"
                    },
                    {
                        empId: "E103",
                        empName: "Kiran",
                        dept: "Fiori",
                        city: "Chennai"
                    }
                ]
            };
            var oTwoWayModel = new JSONModel(oData);
            this.getView().setModel(oTwoWayModel, "twoWayModel");

            var oTableModel=new JSONModel(oTableData)
            this.getView().setModel(oTableModel,"oProductModel");

            var oSimpleFormModel=new JSONModel(oSimpleFormData);
            this.getView().setModel(oSimpleFormModel,"empFormModel")

            var oModel = new JSONModel(oData2);
            this.getView().setModel(oModel, "emp");
        },
        onPress: function(){
            this.getOwnerComponent().getRouter().navTo("Routeview2")
        },
        onPressTable: function(){
            this.getOwnerComponent().getRouter().navTo("Routeview3")
        },
        onPressRespTable: function(){
            this.getOwnerComponent().getRouter().navTo("Routeview4")
        },
        onPressBinding: function(){
            this.getOwnerComponent().getRouter().navTo("Routeview5")
        },
        onPressBinding2: function(){
            this.getOwnerComponent().getRouter().navTo("Routeview6")
        },
        onPressPractice: function(){
            this.getOwnerComponent().getRouter().navTo("Routeview7")
        },
         onOpenFragment: function () {
            var oView = this.getView();

            if (!this.oDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "com.project2.zproject2.fragments.TableDialog",
                    controller: this
                }).then(function (oDialog) {
                    this.oDialog = oDialog;
                    oView.addDependent(this.oDialog);
                    this.oDialog.open();
                }.bind(this));
            } else {
                this.oDialog.open();
            }
        },

        onCloseFragment: function () {
            this.oDialog.close();
        },
        
    });
});