import { test, expect } from '@playwright/test';
import { invokeLambda } from '../utils/invokeLambda';


test('Invoke Lambda Function', async () => {
  const lambdaInvoker = new invokeLambda();
  
  // Definimos el nombre de la función Lambda y el payload
  const functionName = "getWeather";
  const payload = { body: JSON.stringify({ city: "Guadalajara" }) };

  // Invocamos la Lambda y esperamos la respuesta
  const response = await lambdaInvoker.invoke(functionName, payload);

  // Validamos que la respuesta contenga los datos esperados
  expect(response).toBeDefined();
  expect(response.errorMessage).toBeUndefined();
  expect(response.statusCode).toBe(200);

// 1) Aserciones sobre el envoltorio (API Gateway style)
  expect(response).toBeDefined();
  expect(response.statusCode).toBe(200);
  expect(response.body).toBeDefined();

  // 2) Parsear el body (viene como string)
  const body = typeof response.body === 'string'
    ? JSON.parse(response.body)
    : response.body;

  // 3) Aserciones sobre el contenido real
  expect(body).toBeDefined();
  // Si tu Lambda devuelve 'city' dentro del body:
  // (en el screenshot se ve "city":"Aguascalientes, México")
  expect(body.city).toBeDefined();
  expect(body.city).toContain("Guadalajara");
  // Otros checks útiles:
  expect(body.source).toBe('open-meteo');
  expect(body.coords).toBeDefined();
  expect(body.hourly).toBeDefined();

 
  // Mostramos la respuesta en consola
  console.log("Respuesta del Lambda:", response);
  console.log('Parsed body:', body);
});