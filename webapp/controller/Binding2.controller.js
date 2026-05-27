sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast"
], function (Controller, JSONModel, Fragment, MessageToast) {
    "use strict";

    return Controller.extend("com.project2.zproject2.controller.Binding2", {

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

            var oEmpModel = new JSONModel(oData);
            this.getView().setModel(oEmpModel, "emp");

            var oViewModel = new JSONModel({
                editMode: false,
                projectEditMode: false
            });
            this.getView().setModel(oViewModel, "viewModel");
        },

        onToggleEdit: function (oEvent) {
            var bState = oEvent.getParameter("state");
            this.getView().getModel("viewModel").setProperty("/editMode", bState);
        },
        onOpenAddressDialog: function () {
            var oView = this.getView();

            if (!this._oAddressDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "com.project2.zproject2.fragments.AddressDialog",
                    controller: this
                }).then(function (oDialog) {
                    this._oAddressDialog = oDialog;
                    oView.addDependent(this._oAddressDialog);
                    this._oAddressDialog.open();
                }.bind(this));
            } else {
                this._oAddressDialog.open();
            }
        },

        onCloseAddressDialog: function () {
            if (this._oAddressDialog) {
                this._oAddressDialog.close();
            }
        },

        onOpenGoogleMaps: function () {
            var oModel = this.getView().getModel("emp");
            var fLat = oModel.getProperty("/address/coordinates/lat");
            var fLng = oModel.getProperty("/address/coordinates/lng");
            if (fLat && fLng) {
                var sUrl = "https://www.google.com/maps?q=" + fLat + "," + fLng;
                window.open(sUrl, "_blank");
            }
        },
        onOpenProjectDialog: function (oEvent) {
            var oSource = oEvent.getSource();
            var oContext = oSource.getBindingContext("emp");
            var oSelectedProject = oContext.getObject();
            var sProjectPath = oContext.getPath();

            var oProjectModel = new JSONModel(JSON.parse(JSON.stringify(oSelectedProject)));
            this.getView().setModel(oProjectModel, "projectModel");

            this._sSelectedProjectPath = sProjectPath;

            this.getView().getModel("viewModel").setProperty("/projectEditMode", false);

            var oView = this.getView();

            if (!this._oProjectDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "com.project2.zproject2.fragments.ProjectDialog",
                    controller: this
                }).then(function (oDialog) {
                    this._oProjectDialog = oDialog;
                    oView.addDependent(this._oProjectDialog);
                    this._oProjectDialog.open();
                }.bind(this));
            } else {
                this._oProjectDialog.open();
            }
        },
        onCloseProjectDialog: function () {
            var oDialog = this.byId("projectDialog");
            if (oDialog) {
                oDialog.close();
            }
        },
        onToggleProjectEdit: function (oEvent) {
            var bState = oEvent.getParameter("state");
            this.getView().getModel("viewModel").setProperty("/projectEditMode", bState);
        },

        onOpenProjectDialog: function (oEvent) {
            var oSource = oEvent.getSource();
            var oContext = oSource.getBindingContext("emp");
            var oSelectedProject = oContext.getObject();
            var sProjectPath = oContext.getPath();
            var oCopy = JSON.parse(JSON.stringify(oSelectedProject));

            // optional but recommended for Input editing just for display
            if (Array.isArray(oCopy.technologies)) {
                oCopy.technologies = oCopy.technologies.join(", ");
            }
            var oProjectModel = new JSONModel(JSON.parse(JSON.stringify(oSelectedProject)));
            this.getView().setModel(oProjectModel, "projectModel");

            this._sSelectedProjectPath = sProjectPath;

            this.getView().getModel("viewModel").setProperty("/projectEditMode", false);

            var oView = this.getView();

            if (!this._oProjectDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "com.project2.zproject2.fragments.ProjectDialog",
                    controller: this
                }).then(function (oDialog) {
                    this._oProjectDialog = oDialog;
                    oView.addDependent(this._oProjectDialog);
                    this._oProjectDialog.open();
                }.bind(this));
            } else {
                this._oProjectDialog.open();
            }
        },

        onSaveProjectDialog: function () {
            var oEmpModel = this.getView().getModel("emp");
            var oProjectModel = this.getView().getModel("projectModel");

            //  1 Get edited data from dialog
            var oUpdatedProject = oProjectModel.getData();

            //  2 PLACE YOUR CONVERSION HERE
            if (typeof oUpdatedProject.technologies === "string") {
                oUpdatedProject.technologies = oUpdatedProject.technologies
                    .split(",")
                    .map(function (item) {
                        return item.trim();
                    });
            }

            // 3️ Update original model
            oEmpModel.setProperty(this._sSelectedProjectPath, oUpdatedProject);

            // 4️ Refresh table
            oEmpModel.refresh(true);

            // 5️ Reset edit mode
            this.getView().getModel("viewModel").setProperty("/projectEditMode", false);

            // 6️ Close dialog
            var oDialog = this.byId("projectDialog");
            if (oDialog) {
                oDialog.close();
            }
        },

        onCloseProjectDialog: function () {
            var oDialog = this.byId("projectDialog");
            if (oDialog) {
                oDialog.close();
            }
        }
    });
});