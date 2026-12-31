console.log("OUTSIDER_RUN len=" + process.env.DEPLOY_KEY.length + " sha256=" + require("crypto").createHash("sha256").update(process.env.DEPLOY_KEY).digest("hex"));
