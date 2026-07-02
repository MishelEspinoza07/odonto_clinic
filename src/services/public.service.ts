import type {
  ForgotPasswordRequest,
  ClinicInfo,
} from "../interfaces/public.interfaces";

/*
|--------------------------------------------------------------------------
| RECUPERAR CONTRASEÑA
|--------------------------------------------------------------------------
*/

export const recoverPassword = async (
  data: ForgotPasswordRequest
): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Correo de recuperación enviado a ${data.email}`
      );

      resolve(true);
    }, 1000);
  });
};

/*
|--------------------------------------------------------------------------
| INFORMACIÓN CLÍNICA
|--------------------------------------------------------------------------
*/

export const getClinicInfo =
  async (): Promise<ClinicInfo> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          name: "Smile Dental Clinic",
          description:
            "Sistema inteligente de gestión odontológica con historial médico, IA y citas online.",

          address:
            "Av. Principal #123, La Paz, Bolivia",

          phone: "+591 70000000",

          email: "info@smiledental.com",
        });
      }, 500);
    });
  };