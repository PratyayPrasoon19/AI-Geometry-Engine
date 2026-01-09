console.info("Geometry Drawer Version:", "1.0.0");

let server = "";

if (window.location.host.includes("localhost")) {
    server = "http://localhost:5000";
} else if (window.location.host.includes("hosted")) { // use for hosted sites
    server = "https://dev.hosted.com";
} else {
    console.error("UNKNOWN DOMAIN — using fallback localhost");
    server = "http://localhost:5000";
}

console.log("Server URL:", server);

export const GENERATE_SHAPE_URL = server + "/generate-shape";
