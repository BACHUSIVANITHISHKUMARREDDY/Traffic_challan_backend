const express = require("express");
const asyncHandler = require("express-async-handler");
const { createChallan, getChallanByVehicle, payChallan } = require("../controllers/challancontroller"); 
const router = express.Router();
router.post("/create", asyncHandler(createChallan));
router.get("/search/:vehicleNumber", asyncHandler(getChallanByVehicle));
router.put("/pay/:id", asyncHandler(payChallan));
module.exports = router;
