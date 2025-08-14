// Importamos el cliente de AWS Lambda y el comando para invocar funciones
import { LambdaClient, InvokeCommand } from "@aws-sdk/client-lambda";

// Cargamos las variables de entorno desde un archivo .env
import dotenv from "dotenv";
dotenv.config();

// Creamos una instancia del cliente Lambda
// El 'region' se obtiene de la variable de entorno AWS_REGION
const lambda = new LambdaClient({ region: process.env.AWS_REGION });

/**
 * Función principal para invocar la Lambda
 */
async function invocarLambda() {
  // Nombre de la función Lambda que queremos invocar
  const functionName = "getWeather";

  // Payload: información que enviamos a la Lambda
  // Debe ser un objeto convertido a JSON
  const payload = JSON.stringify({"body": "{\"city\":\"Guadalajara\"}"});

  // Creamos el comando para invocar la Lambda
  const command = new InvokeCommand({
    FunctionName: functionName,              // Nombre de la función a invocar
    Payload: Buffer.from(payload),           // Convertimos el payload a Buffer
    InvocationType: "RequestResponse"        // Esperar la respuesta antes de continuar
  });

  try {
    // Enviamos el comando y esperamos la respuesta
    const response = await lambda.send(command);

    // La respuesta viene como Uint8Array, así que la convertimos a string y luego a objeto JSON
    const responsePayload = JSON.parse(
      Buffer.from(response.Payload as Uint8Array).toString()
    );

    // Mostramos en consola la respuesta de la Lambda
    console.log("Respuesta del lambda: ", responsePayload);

    // Validamos si la Lambda devolvió un mensaje de error
    if (responsePayload.errorMessage) {
      console.error("ERROR EN LA RESPUESTA: ", responsePayload.errorMessage);
    } else {
      console.log("Todo OK, la Lambda respondió correctamente.");
    }
  } catch (error) {
    // Si ocurre un error en la invocación, lo mostramos
    // Aquí puede aparecer AccessDeniedException si no tienes permisos
    console.error("Error al invocar el Lambda, revisemos la configuración", error);
  }
}

// Llamamos a nuestra función
invocarLambda();
