// Tutorial del cliente de Open Payments
// Objetivo: Realizar un pago entre pares entre dos direcciones de billetera (usando cuentas en la cuenta de prueba)
// ConfiguraciÃ³n inicial
import { createAuthenticatedClient } from '@interledger/open-payments';
import fs from 'fs';
import { isFinalizedGrant } from '@interledger/open-payments';
// a. Importar dependencias y configurar el cliente
(async () => {
    const privateKey = fs.readFileSync('private.key', 'utf8');
    const client = await createAuthenticatedClient({
        walletAddressUrl: "https://ilp.interledger-test.dev/mvr",
        privateKey: privateKey,
        keyId: "54b018ff-bbbf-4b6a-a6d6-891915678820"
    })

const sendingWalletAddress = await client.walletAddress.get(
    {
        url: "https://ilp.interledger-test.dev/cristeran"
    }
)

const receivingWalletAddress = await client.walletAddress.get(
    {
        url: "https://ilp.interledger-test.dev/odanielccz"
    }
)

console.log("Sending Wallet Address:", sendingWalletAddress);
console.log("Receiving Wallet Address:", receivingWalletAddress);

//concesion para el flujo entrante
const incomingPaymentGrant = await client.grant.request(
    {
        url: receivingWalletAddress.authServer,
    },
    {
        access_token: {
            access: [
                {
                    type: "incoming-payment",
                    actions: ['create']
                }
            ]
    }}
);

if (!isFinalizedGrant(incomingPaymentGrant)) {
    throw new Error("The incoming payment grant is not finalized.");
}

const incomingPayment = await client.incomingPayment.create({
    url: receivingWalletAddress.resourceServer,
    accessToken: incomingPaymentGrant.access_token.value

},
{
    walletAddress: receivingWalletAddress.id,
    incomingAmount: {
        assetCode: receivingWalletAddress.assetCode,
        assetScale: receivingWalletAddress.assetScale,
        value: "1000"
    }
}
);

console.log("Incoming Payment Created:", {incomingPayment})

})();

// b. Crear una instancia del cliente Open Payments
// c. Cargar la clave privada del archivo
// d. Configurar las direcciones de las billeteras del remitente y el receptor
// Flujo de pago entre pares
// 1. Obtener una concesiÃ³n para un pago entrante)
// 2. Obtener una concesiÃ³n para un pago entrante
// 3. Crear un pago entrante para el receptor

// 4. Crear un concesiÃ³n para una cotizaciÃ³n
// 5. Obtener una cotizaciÃ³n para el remitente
// 6. Obtener una concesiÃ³n para un pago saliente
// 7. Continuar con la concesiÃ³n del pago saliente
// 8. Finalizar la concesiÃ³n del pago saliente
// 9. Continuar con la cotizaciÃ³n de pago saliente