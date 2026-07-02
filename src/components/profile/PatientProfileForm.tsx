const PatientProfileForm = ({ user }: any) => {
  return (
    <div>
      <p>Nombre: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Rol: Paciente</p>
    </div>
  );
};

export default PatientProfileForm;