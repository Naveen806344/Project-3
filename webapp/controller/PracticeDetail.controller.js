sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/project2/zproject2/model/formatter"
], function (Controller, formatter) {
    "use strict";

    return Controller.extend("com.project2.zproject2.controller.PracticeDetail", {
        formatter: formatter,
        onInit: function () {

            var oRouter =
                this.getOwnerComponent().getRouter();

            oRouter.getRoute("PracticeDetail")
                .attachPatternMatched(this.onRouteMatched, this);

        },

        onRouteMatched: function (oEvent) {

            var sEmpId =
                oEvent.getParameter("arguments").empId;

            var oModel = this.getOwnerComponent().getModel("practice");

            var aEmployees =
                oModel.getProperty("/employees");

            var oSelectedEmployee =
                aEmployees.find(function (oEmp) {
                    return oEmp.id === sEmpId;
                });

            oModel.setProperty("/selectedEmployee", oSelectedEmployee);

        },

        onBack: function () {
            history.go(-1);
        },
        onOpenDialog: function () {

            if (!this._oDialog) {

                this._oDialog =
                    sap.ui.xmlfragment(
                        this.getView().getId(),
                        "com.project2.zproject2.view.EmployeeDialog",
                        this
                    );

                this.getView().addDependent(
                    this._oDialog
                );

            }

            this._oDialog.open();

        },
        onCloseDialog: function () {

            this._oDialog.close();

        }

    });
});