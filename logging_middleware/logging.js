const token=process.env.ACCESS_TOKEN;

export function setLogToken(nextToken) {
  token=nextToken;
}

export async function Log(stack,level,pkg,message) {
  try {
    const res=await fetch("http://20.244.56.144/evaluation-service/logs", {
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        Authorization:'Bearer ${token}',
      },
      body:JSON.stringify({ stack,level,package:pkg,message}),
    });
    return res.ok?await res.json():null;
  } 
  catch {
    return null;
  }
}
