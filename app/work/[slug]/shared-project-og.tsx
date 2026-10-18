export function ProjectOgImage({
  title,
  category,
  imageUrl,
}: {
  title: string;
  category: string;
  imageUrl?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        position: "relative",
        background:
          "radial-gradient(circle at 85% 0%, #5a2a08 0%, #110d07 55%)",
      }}
    >
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}
      <div
        style={{
          display: "flex",
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(0deg, rgba(17,13,7,0.92) 0%, rgba(17,13,7,0.45) 55%, rgba(17,13,7,0.2) 100%)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          background: "linear-gradient(90deg, #fbb836, #f7801f, #f5671c)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 56,
          left: 80,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
          color: "#ffffff",
        }}
      >
        Quite<span style={{ color: "#f7801f" }}>Solution</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
          padding: "0 80px 70px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            fontSize: 20,
            fontWeight: 700,
            color: "#110d07",
            background: "linear-gradient(90deg, #fbb836, #f7801f)",
            borderRadius: 999,
            padding: "8px 22px",
            marginBottom: 28,
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          {category}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
            color: "#ffffff",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
}
