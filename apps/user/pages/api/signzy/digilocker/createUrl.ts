import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

const SIGNZY_BASE_URL = 'https://api-preproduction.signzy.app/api/v3';
const SIGNZY_API_KEY = process.env.SIGNZY_API_KEY || 't95Fl06ewWteZVSGMaK8cNhWYFynTRFp';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  console.log('API Route Hit:', {
    method: req.method,
    url: req.url,
    body: req.body,
  });

  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization'
  );

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    console.log('Handling OPTIONS request');
    res.status(200).end();
    return;
  }

  try {
    const requestUrl = `${SIGNZY_BASE_URL}/digilocker/createUrl`;
    const headers = {
      'Authorization': SIGNZY_API_KEY,
      'Content-Type': 'application/json',
    };

    // Log the incoming request
    console.log('Incoming request:', {
      method: req.method,
      url: req.url,
      headers: req.headers,
      body: req.body,
    });

    // Log the outgoing request to Signzy
    console.log('Making request to Signzy:', {
      url: requestUrl,
      method: req.method,
      headers: {
        ...headers,
        'Authorization': '***' // Hide API key in logs
      },
      body: req.body,
    });
    
    const response = await axios({
      method: 'POST',
      url: requestUrl,
      headers,
      data: req.body,
      validateStatus: (status) => true, // Don't throw on any status code
    });

    // Log the response from Signzy
    console.log('Signzy response:', {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      data: response.data,
    });
    
    // Forward the response to the client
    res.status(response.status).json(response.data);
  } catch (error: any) {
    // Log any errors
    console.error('Signzy API Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
      config: {
        url: error.config?.url,
        method: error.config?.method,
        headers: {
          ...error.config?.headers,
          'Authorization': '***' // Hide API key in logs
        },
        data: error.config?.data,
      }
    });
    
    // Send error response to client
    res.status(error.response?.status || 500).json(
      error.response?.data || { 
        error: 'Internal Server Error',
        message: error.message 
      }
    );
  }
} 