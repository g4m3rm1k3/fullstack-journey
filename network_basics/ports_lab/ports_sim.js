const services = {
  80: "HTTP Service",
  443: "HTTPS Service",
  21: "FTP Service",
};

function listen(port) {
  const service = services[port];
  if (!service) throw new Error(`No service on port ${port}`);
  console.log(`${service} listening on port ${port}`);
  return function handleRequest(request) {
    console.log(`Recieved "${request}" on port ${port}`);
    return `${service} handled request: ${request}`;
  };
}

function sendRequest(client, ip, port, request) {
  console.log(`${client} -> ${ip}:${port} - ${request}`);
  const server = listen(port);
  const response = server(request);
  console.log(`${ip}:${port} -> ${client}: ${response}\n`);
}

// Tests
sendRequest("Client_A", "93.184.216.34", 80, "GET /index.html");
sendRequest("Client_B", "93.184.216.34", 443, "GET /secure.html");
try {
  sendRequest("Client_C", "93.184.216.34", 22, "GET /ssh");
} catch (err) {
  console.error("❌", err.message);
}
