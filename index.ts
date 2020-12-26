import express from "express";
const path = require("path");
const { JSDOM } = require("jsdom");
const Datauri = require("datauri");

const app = express();
const server = require("http").Server(app);
const io = require("socket.io")(server).listen(server);

app.use(express.static(__dirname + "/public"));

app.get("/", function (req: express.Request, res: express.Response) {
  res.sendFile(__dirname + "/index.html");
});

async function setupAuthoritativePhaser() {
  JSDOM.fromFile(path.join(__dirname, "server/index.html"), {
    // To run the scripts in the html file
    runScripts: "dangerously",
    // Also load supported external resources
    resources: "usable",
    // So requestAnimatinFrame events fire
    pretendToBeVisual: true,
  })
    .then((dom: any) => {
      dom.window.URL.createObjectURL = (blob: any) => {
        if (blob) {
          const datauri = new Datauri();
          return datauri.format(
            blob.type,
            blob[Object.getOwnPropertySymbols(blob)[0]]._buffer
          ).content;
        }
      };
      dom.window.URL.revokeObjectURL = (objectURL: any) => {};
      dom.window.gameLoaded = () => {
        server.listen(8081, function () {
          console.log(`Listening on ${server.address().port}`);
        });
      };
      dom.window.io = io;
    })
    .catch((error: Error) => {
      console.log(error.message);
    });
}

setupAuthoritativePhaser();
