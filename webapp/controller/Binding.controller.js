sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("com.project2.zproject2.controller.Binding", {
        onInit: function () {
            var oData = {
                id: 1001,
                name: "Praveen Nalajala",
                active: true,
                rating: 4.7,
                age: 29,
                email: "praveen@example.com",
                phone: null,
                createdAt: "2026-04-21T18:45:00Z",
                address: {
                    street: "MG Road",
                    city: "Hyderabad",
                    state: "Telangana",
                    country: "India",
                    postalCode: 500001,
                    coordinates: {
                        lat: 17.385044,
                        lng: 78.486671
                    }
                },
                skills: [
                    "Java",
                    "Node.js",
                    "JavaScript",
                    "SAP CAPM",
                    "UI5"
                ],
                projects: [
                    {
                        projectId: "P100",
                        name: "SAP BTP Integration",
                        status: "Completed",
                        budget: 15000.50,
                        technologies: ["Java", "Spring Boot", "SAP BTP"],
                        team: {
                            lead: "Praveen",
                            members: 5
                        }
                    },
                    {
                        projectId: "P200",
                        name: "Order Management API",
                        status: "In Progress",
                        budget: 8200,
                        technologies: ["Node.js", "CAPM", "HANA"],
                        team: {
                            lead: "Ahmed",
                            members: 3
                        }
                    }
                ],
                preferences: {
                    notifications: true,
                    language: "en",
                    theme: "dark",
                    dashboard: {
                        widgets: [
                            {
                                type: "chart",
                                title: "Sales Overview",
                                settings: {
                                    refreshInterval: 30,
                                    chartType: "line"
                                }
                            },
                            {
                                type: "table",
                                title: "Recent Orders",
                                columns: ["OrderId", "Customer", "Amount", "Status"]
                            }
                        ]
                    }
                },
                mixedArray: [
                    "text value",
                    123,
                    false,
                    null,
                    {
                        nestedKey: "nestedValue",
                        nestedNumber: 55
                    },
                    [1, 2, 3, 4]
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "emp");
        },

        onShowName: function () {
            var sName = this.getView().getModel("emp").getProperty("/name");
            MessageToast.show("Name: " + sName);
        }
    });
});