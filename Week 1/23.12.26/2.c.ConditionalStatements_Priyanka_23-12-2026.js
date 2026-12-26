function launchBrowser(browserName) {

    if (browserName === "chrome") {
        console.log("This is Chrome");
    }
    else {
        console.log("This is a different browser");
    }

}

launchBrowser("chrome");
launchBrowser("safari");
launchBrowser("firefox");


function runTests(testType) {
    switch (testType) {
        case "smoke":
            console.log("testType is smoke");
            break

        case "sanity":
            console.log("testType is sanity");
            break

        case "regression":
            console.log("testType is regression");
                    
            break;
    
        default:
            console.log("testType is smoke");
            break;
    }
}

runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("random");
