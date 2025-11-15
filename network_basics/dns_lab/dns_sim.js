// DNS + Server Simulation

// Fake DNS records
const dnsTable = {
  "example.com": "93.184.216.34",
  "myapp.local": "192.168.1.10",
};

// Simulated DNS resolver
function resolveDomain(domain) {
  const ip = dnsTable[domain];
  if (!ip) throw new Error("Domain not found");
  console.log(`DNS: ${domain} resolved to ${ip}`);
  return ip;
}

// Basic server listener
function startServer(ip, port) {
  console.log(`Server listening on ${ip}:${port}`);
  return function receiveReqeust(request) {
    console.log(`Received request: ${request}`);
    return `Response from ${ip}:${port} -> OK`;
  };
}

// Simulate client
function clientRequest(domain, port, request) {
  const ip = resolveDomain(domain);
  const server = startServer(ip, port);
  const response = server(request);
  console.log(`Client received: ${response}`);
}

clientRequest("example.com", 80, "GET /index.html");

try{
    clientRequest("unknown.com", 80, "GET /");
}catch (err){
    console.error("❌", err.message);
}