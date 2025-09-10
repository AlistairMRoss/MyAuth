/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "myauth",
      removal: input?.stage === "live" ? "retain" : "remove",
      protect: ["live"].includes(input?.stage),
      home: "aws",
      providers: input?.stage === "live" ? {
        aws: {
          profile: "my_site",
          region: "af-south-1", 
        }
      } : {}
    };
  },
  async run() {
    new sst.aws.Auth("Auth", {
      issuer: './src/auth.handler',
      domain: {
        name: 'auth.alistairmikeross.com'
      }
    });

  },
});