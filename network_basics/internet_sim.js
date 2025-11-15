// Internet Simulation - request/response cycle

function sendRequest(client, server, data) {
  console.log(`${client} -> ${server}: Sending "${data}`);
  return receiveRequest(server, client, data);
}

function receiveRequest(server, client, data) {
  console.log(`${server} received data: "${data}"`);
  const response = `Response from ${server}: OK`;
  return sendResponse(server, client, response);
}

function sendResponse(server, client, response) {
  console.log(`${server} -> ${client}: ${response}`);
  return response;
}

// Test
console.log(sendRequest("Client_A", "Server_B", "GET / index.html"));

function simulateLatency(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendRequestAsync(client, server, data) {
  console.log(`${client} -> ${server}: Sending "${data}"`);
  await simulateLatency(500);
  console.log(`${server} recieved data.`);
  await simulateLatency(300);
  console.log(`${server} -> ${client}: Response OK`);
}

sendRequestAsync("Client_A", "Server_B", "GET /index.html");
