import ImagePreview from "../components/ImagePreview";
import Controls from "../components/Controls";

export default function Generate({
  loading,
  image,
  setLoading,
  setImage,
  setHistory,
}) {
  return (
    <>
      <ImagePreview loading={loading} image={image} />
      <Controls
        setLoading={setLoading}
        setImage={setImage}
        setHistory={setHistory}
      />
    </>
  );
}
