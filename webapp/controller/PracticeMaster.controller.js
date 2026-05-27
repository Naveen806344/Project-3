sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], function (Controller, JSONModel, Filter, FilterOperator, Sorter) {
    "use strict";

    return Controller.extend("com.project2.zproject2.controller.PracticeMaster", {

        onInit: function () {
            this.bDescending = false;
            var oData = {
                employees: [
                    { id: "101", name: "Naveen", department: "UI5", salary: 25000, status: "Active", city: "Vizag" },
                    { id: "102", name: "Kiran", department: "ABAP", salary: 32000, status: "Inactive", city: "Hyderabad" },
                    { id: "103", name: "Sai", department: "Fiori", salary: 28000, status: "Active", city: "Chennai" },
                    { id: "104", name: "Ravi", department: "BTP", salary: 35000, status: "Active", city: "Bangalore" },
                    { id: "105", name: "Anil", department: "UI5", salary: 27000, status: "Inactive", city: "Pune" },
                    { id: "106", name: "Meena", department: "ABAP", salary: 42000, status: "Active", city: "Mumbai" },
                    { id: "107", name: "Priya", department: "Fiori", salary: 31000, status: "Active", city: "Delhi" },
                    { id: "108", name: "Arjun", department: "BTP", salary: 39000, status: "Inactive", city: "Vizag" },
                    { id: "109", name: "Suresh", department: "UI5", salary: 29000, status: "Active", city: "Hyderabad" },
                    { id: "110", name: "Divya", department: "ABAP", salary: 45000, status: "Active", city: "Chennai" }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getOwnerComponent().setModel(oModel, "practice");
        },

        onSearch: function (oEvent) {
            var sQuery = oEvent.getParameter("newValue");

            var oTable = this.byId("empTable");

            var oBinding = oTable.getBinding("items");

            var aFilters = [];
            if (sQuery) {

                var oNameFilter =
                    new Filter(
                        "name",
                        FilterOperator.Contains,
                        sQuery
                    );

                var oDeptFilter =
                    new Filter(
                        "department",
                        FilterOperator.Contains,
                        sQuery
                    );

                var oMainFilter =
                    new Filter({
                        filters: [
                            oNameFilter,
                            oDeptFilter
                        ],
                        and: false
                    });
                aFilters.push(oMainFilter);
            }

            oBinding.filter(aFilters);
        },
        onSortByName: function () {

            var oBinding =
                this.byId("empTable").getBinding("items");

            var oSorter =
                new Sorter("name", this.bDescending);

            oBinding.sort(oSorter);
            this.bDescending =
                !this.bDescending;

        },

onClearFilter: function () {

    var oBinding =
        this.byId("empTable").getBinding("items");

    oBinding.filter([]);

    this.byId("searchField").setValue("");

},
        onGoWithParam: function (oEvent) {

            var oItem =
                oEvent.getSource().getParent();

          var oContext = oItem.getBindingContext("practice");

            var oData =
                oContext.getObject();

            var sEmpId =
                oData.id;

            this.getOwnerComponent()
                .getRouter()
                .navTo(
                    "PracticeDetail",
                    {
                        empId: sEmpId
                    }
            );
        }

    });
});