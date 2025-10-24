import {createServer } from 'https';
import app  from './app';
import { initSocket  } from './socket'

const httpServer = createServer(app);
const port  = process.env.PORT || 4000


initSocket(httpServer);
httpServer.listen(port,() =>{
    console.log(`server listenning on ${port}`)
})

