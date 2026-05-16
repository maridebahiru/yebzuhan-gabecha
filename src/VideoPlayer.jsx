import ReactPlayer from "react-player";

const VideoPlayer = ({ src }) => {
  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-xl overflow-hidden bg-brand-dark-mid/90 shadow-[0_0_20px_rgba(184,134,46,0.15)] border border-brand-gold/20 aspect-video">
      <ReactPlayer
        url={src}
        width="100%"
        height="100%"
        controls={true}
        style={{ position: 'absolute', top: 0, left: 0 }}
      />
    </div>
  );
};

export default VideoPlayer;
