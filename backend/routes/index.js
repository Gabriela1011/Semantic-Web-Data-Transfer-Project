const express = require("express");
const router = express.Router();
const { interogarea1 } = require("../controllers/interogarea1Controller");
const { insertData } = require("../controllers/dataJsonController");
const { interogarea3 } = require("../controllers/interogarea3Controller");
const { insertGraphQL } = require("../controllers/insertGraphQL");
const { addReview } = require("../controllers/reviewsController")

router.get("/interogarea1", interogarea1);
router.post("/insertData", insertData);
router.get("/interogarea3", interogarea3);
router.post("/insertGraphQL", insertGraphQL);
router.post("/addReview", addReview);

module.exports = router;