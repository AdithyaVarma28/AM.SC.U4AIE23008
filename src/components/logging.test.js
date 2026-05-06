import test from "node:test";
import assert from "node:assert/strict";
import {Log,setLogToken} from "./logging.js";

test("Logging",async()=>{
  globalThis.fetch=async ()=>({ok:true,json:async()=>({ok:true})});

  setLogToken("test-token");
  const result=await Log("backend","error","handler","msg");

  assert.deepEqual(result,{ok:true});
});
