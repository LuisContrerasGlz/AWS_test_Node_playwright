// Importamos el cliente de AWS Lambda y el comando para invocar funciones
import { LambdaClient, InvokeCommand } from "@aws-sdk/client-lambda";

// Cargamos las variables de entorno desde un archivo .env
import dotenv from "dotenv";
dotenv.config();

export class invokeLambda {
  private lambda: LambdaClient;

  constructor() {
    // Creamos una instancia del cliente Lambda
    // El 'region' se obtiene de la variable de entorno AWS_REGION
    this.lambda = new LambdaClient({ region: process.env.AWS_REGION });
  }

  async invoke(functionName: string, payload: object): Promise<any> {
    // Convertimos el payload a JSON y luego a Buffer
    const payloadString = JSON.stringify(payload);
    const command = new InvokeCommand({
      FunctionName: functionName,                           // Nombre de la función a invocar
      Payload: Buffer.from(JSON.stringify(payload)),        // Convertimos el payload a Buffer
      InvocationType: "RequestResponse"                     // Esperar la respuesta antes de continuar
    });

    try {
      // Enviamos el comando y esperamos la respuesta
      const response = await this.lambda.send(command);
      return JSON.parse(Buffer.from(response.Payload as Uint8Array).toString());
    } catch (error) {
      // Si ocurre un error en la invocación, lo mostramos
      console.error("Error al invocar el Lambda,", error);
      throw error; // Re-lanzamos el error para que pueda ser manejado por quien invoque este método
    }
  }
}