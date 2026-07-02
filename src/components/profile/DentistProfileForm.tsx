const DentistProfileForm = ({ user }: any) => {
  return (
    <div>
      <p>Nombre: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Especialidad: {user.specialty}</p>
      <p>Rol: Dentista</p>
    </div>
  );
};

export default DentistProfileForm;