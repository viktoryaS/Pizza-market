import { useSelector } from 'react-redux';

function Username() {
  // получаем состояния из redux с помощью useSelector и получает весе состояния целиком
  const username = useSelector((state) => state.user.username);

  if (!username) return null;

  return (
    <div className="hidden text-sm font-semibold md:block">{username}</div>
  );
}

export default Username;
