interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: () => void;
}

export default function BlackBackgroundOverlay({
  setIsModalOpen,
  isModalOpen,
}: IProps) {
  return (
    <div
      onClick={setIsModalOpen}
      className={`fixed inset-0 bg-black/30 z-50 ${isModalOpen ? "opacity-100" : "opacity-0"}`}
    />
  );
}
