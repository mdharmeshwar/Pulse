interface Props {
  style: string;
  skin: string;
  hair: string;
}

const EYE = '#1a1a2e';

function FLongHair({ hair }: { hair: string }) {
  return (
    <>
      <rect x="7" y="17" width="5.5" height="22" rx="2.7" fill={hair} />
      <rect x="27.5" y="17" width="5.5" height="22" rx="2.7" fill={hair} />
      <path d="M11 22 Q11 8.5 20 8.5 Q29 8.5 29 22" fill={hair} />
    </>
  );
}

function FCurlyHair({ hair }: { hair: string }) {
  return (
    <>
      <ellipse cx="20" cy="13" rx="13" ry="8" fill={hair} />
      <ellipse cx="9" cy="20" rx="4.5" ry="8" fill={hair} />
      <ellipse cx="31" cy="20" rx="4.5" ry="8" fill={hair} />
    </>
  );
}

function FBunHair({ hair }: { hair: string }) {
  return (
    <>
      <rect x="8.5" y="17" width="3.5" height="10" rx="1.5" fill={hair} />
      <rect x="28" y="17" width="3.5" height="10" rx="1.5" fill={hair} />
      <path d="M11 22 Q12 13 20 13 Q28 13 29 22" fill={hair} />
      <circle cx="20" cy="7.5" r="5.5" fill={hair} />
      <circle cx="20" cy="7.5" r="3" fill={hair} opacity="0.65" />
    </>
  );
}

function FBobHair({ hair }: { hair: string }) {
  return (
    <path d="M8.5 23 Q8.5 8 20 8 Q31.5 8 31.5 23 Q31.5 33 20 33 Q8.5 33 8.5 23Z" fill={hair} />
  );
}

function MCrewHair({ hair }: { hair: string }) {
  return (
    <path d="M12 21 Q11 9 20 9 Q29 9 28 21" fill={hair} />
  );
}

function MSpikyHair({ hair }: { hair: string }) {
  return (
    <>
      <path d="M12 21 Q12 13 20 13 Q28 13 28 21" fill={hair} />
      <polygon points="14,13 16.5,5 19,13" fill={hair} />
      <polygon points="17.5,12 20,4 22.5,12" fill={hair} />
      <polygon points="21,13 23.5,5 26,13" fill={hair} />
    </>
  );
}

function MBeard({ hair, skin }: { hair: string; skin: string }) {
  return (
    <>
      <path d="M12 21 Q11 9 20 9 Q29 9 28 21" fill={hair} />
      <path d="M10.5 25 Q10 35.5 20 35.5 Q30 35.5 29.5 25" fill={hair} opacity="0.85" />
      <rect x="15.5" y="26.5" width="9" height="2.5" rx="1.2" fill={skin} />
    </>
  );
}

function MBaldBeard({ hair }: { hair: string }) {
  return (
    <>
      <path d="M10.5 26 Q10 36 20 36 Q30 36 29.5 26" fill={hair} opacity="0.85" />
      <rect x="14.5" y="27.5" width="11" height="2.5" rx="1.2" fill={hair} opacity="0.7" />
    </>
  );
}

export default function AvatarFace({ style, skin, hair }: Props) {
  const isFemale = style.startsWith('f-');
  const isBob = style === 'f-bob';
  const isBald = style === 'm-bald';

  return (
    <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="100%" height="100%" shapeRendering="geometricPrecision">
      {style === 'f-long' && <FLongHair hair={hair} />}
      {style === 'f-curly' && <FCurlyHair hair={hair} />}
      {style === 'f-bun' && <FBunHair hair={hair} />}
      {style === 'f-bob' && <FBobHair hair={hair} />}
      {style === 'm-crew' && <MCrewHair hair={hair} />}
      {style === 'm-spiky' && <MSpikyHair hair={hair} />}
      {style === 'm-beard' && <MBeard hair={hair} skin={skin} />}
      {style === 'm-bald' && <MBaldBeard hair={hair} />}

      {!isBob && (
        <>
          <ellipse cx="9.2" cy="23" rx="1.8" ry="2.5" fill={skin} />
          <ellipse cx="30.8" cy="23" rx="1.8" ry="2.5" fill={skin} />
        </>
      )}

      <ellipse cx="20" cy="23" rx="10.5" ry="11.5" fill={skin} />

      {isFemale ? (
        <>
          <path d="M13.5 19 Q16 17.8 18.5 19" stroke={EYE} strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <path d="M21.5 19 Q24 17.8 26.5 19" stroke={EYE} strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <ellipse cx="16" cy="21" rx="1.7" ry="1.9" fill={EYE} />
          <ellipse cx="24" cy="21" rx="1.7" ry="1.9" fill={EYE} />
          <circle cx="16.8" cy="20.2" r="0.6" fill="white" />
          <circle cx="24.8" cy="20.2" r="0.6" fill="white" />
          <path d="M17 27.5 Q20 31.5 23 27.5" stroke="#d4888a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <ellipse cx="13" cy="25" rx="2.3" ry="1.4" fill="#ff8888" opacity="0.28" />
          <ellipse cx="27" cy="25" rx="2.3" ry="1.4" fill="#ff8888" opacity="0.28" />
        </>
      ) : (
        <>
          <path d="M13 19.5 Q16 18.3 19 19.5" stroke={EYE} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M21 19.5 Q24 18.3 27 19.5" stroke={EYE} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <ellipse cx="16" cy="21.5" rx="1.7" ry="1.7" fill={EYE} />
          <ellipse cx="24" cy="21.5" rx="1.7" ry="1.7" fill={EYE} />
          <circle cx="16.8" cy="20.7" r="0.6" fill="white" />
          <circle cx="24.8" cy="20.7" r="0.6" fill="white" />
          {!isBald && (
            <path d="M17 27.5 Q20 30.5 23 27.5" stroke="#c47b5a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          )}
          {isBald && (
            <path d="M17 29.5 Q20 32 23 29.5" stroke="#c47b5a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          )}
        </>
      )}
    </svg>
  );
}
