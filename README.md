Meridian Pivot Simulation — Assignment 1

Webhook Receiver Prototype

This project implements a basic webhook receiver prototype using Node.js.

The purpose of the prototype is to demonstrate how an application can receive data from an external service through an HTTP webhook endpoint, validate the incoming request, process the JSON payload, and return an appropriate HTTP response.

Technology Used

- Node.js
- Native Node.js "http" module
- JSON
- HTTP webhooks

No external web framework is required for the webhook receiver.

Project Structure

assignment-1/
├── package.json
├── server.js
└── README.md

How the Webhook Works

The receiver exposes the following endpoint:

POST /api/data

The expected request contains:

- A valid "x-webhook-secret" header.
- A JSON request body.

The server verifies the secret before processing the payload.

Request Flow

External Service
      ↓
POST /api/data
      ↓
Webhook Secret Validation
      ↓
JSON Payload Validation
      ↓
Process Data
      ↓
HTTP Response

Webhook Security

The receiver checks the "x-webhook-secret" request header.

A valid secret allows the request to continue.

An invalid secret returns:

HTTP 401 Unauthorized

with an error message indicating that the webhook secret is invalid.

JSON Validation

The server attempts to parse the request body as JSON.

If the body contains valid JSON, the server processes the data and returns:

HTTP 200 OK

If the body contains invalid JSON, the server returns:

HTTP 400 Bad Request

Running the Application

Install the project dependencies if required:

npm install

Start the server:

node server.js

The server runs on:

http://localhost:3000/

Testing

The webhook can be tested by sending a POST request to:

http://localhost:3000/api/data

The request should include:

x-webhook-secret

and a JSON payload.

Successful Request

A valid request should return a successful response containing the received data.

Invalid Secret

A request with an incorrect webhook secret should return:

401 Unauthorized

Invalid JSON

A request containing invalid JSON should return:

400 Bad Request

Expected Behaviour

Test| Expected Result
Valid secret + valid JSON| 200 OK
Invalid secret| 401 Unauthorized
Valid secret + invalid JSON| 400 Bad Request
Unknown endpoint| 404 Not Found

Learning Outcome

This prototype demonstrates the basic concepts required to build a webhook receiver:

1. Creating an HTTP server with Node.js.
2. Handling HTTP requests and responses.
3. Restricting an endpoint to POST requests.
4. Validating webhook authentication headers.
5. Reading request bodies.
6. Parsing JSON data.
7. Returning appropriate HTTP status codes.
8. Handling invalid requests safely.

Conclusion

Assignment 1 demonstrates a functional Node.js webhook receiver that accepts authenticated JSON data, validates incoming requests, processes valid payloads, and returns appropriate responses for successful and invalid requests.