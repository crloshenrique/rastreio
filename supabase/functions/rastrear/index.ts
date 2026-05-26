import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const WONCA_KEY = 'KniawN9VKP27sgs_Q2NJSTdtSU8mKIpgwuEqHZGk5rI';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    });
  }

  const { codigo } = await req.json();

  const response = await fetch(
    'https://api-labs.wonca.com.br/wonca.labs.v1.LabsService/Track',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Apikey ' + WONCA_KEY
      },
      body: JSON.stringify({ code: codigo })
    }
  );

  const data = await response.json();

  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
});