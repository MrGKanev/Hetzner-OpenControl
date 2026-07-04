import ReactNativeBiometrics, { BiometryTypes } from "react-native-biometrics";

// TEMP: disabled — crashes app (rnBiometrics instance kept for re-enable)
// const rnBiometrics = new ReactNativeBiometrics({
//   allowDeviceCredentials: false,
// });

export type BiometricType = "FaceID" | "TouchID" | "Biometrics" | "none";

// TEMP: disabled — crashes app
export async function getBiometricType(): Promise<BiometricType> {
  return "none";
}

// export async function getBiometricType(): Promise<BiometricType> {
//   try {
//     const { available, biometryType } = await rnBiometrics.isSensorAvailable();
//     if (!available) return "none";
//     if (biometryType === BiometryTypes.FaceID) return "FaceID";
//     if (biometryType === BiometryTypes.TouchID) return "TouchID";
//     return "Biometrics";
//   } catch {
//     return "none";
//   }
// }

// TEMP: disabled — crashes app
export async function authenticateWithBiometrics(
  _reason: string,
): Promise<boolean> {
  return false;
}

// export async function authenticateWithBiometrics(
//   reason: string,
// ): Promise<boolean> {
//   try {
//     const { success } = await rnBiometrics.simplePrompt({
//       promptMessage: reason,
//     });
//     return success;
//   } catch {
//     return false;
//   }
// }

// To re-enable: uncomment the rnBiometrics instance above, remove the stub
// functions, and uncomment the original implementations.
