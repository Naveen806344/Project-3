sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], function (Controller, JSONModel, Filter, FilterOperator, Sorter) {
    "use strict";

    return Controller.extend("com.project2.zproject2.controller.resptable", {

        onInit: function () {

            var oData = {
                employees: [
                    { name: "Naveen", age: 23 },
                    { name: "Rahul", age: 30 },
                    { name: "Kiran", age: 27 }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        // FILTER
        onFilter: function () {
            var oBinding = this.byId("idTable").getBinding("items");

            var oFilter = new Filter("age", FilterOperator.GT, 25);

            oBinding.filter([oFilter]);
        },

        // SORT
        onSort: function () {
            var oBinding = this.byId("idTable").getBinding("items");

            var oSorter = new Sorter("name", false); // false = ASC

            oBinding.sort(oSorter);
        }

    });
});