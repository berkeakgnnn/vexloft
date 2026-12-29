// Short films shown on the building (home page). Each one has a silent clip and
// a first picture in public/films/ (v-<id>.mp4 and .jpg), cut from the published
// film to the shape of the front, where no text is on screen.
export interface Film {
  id: string;
  title: string;
  description: string;
  url: string;
}

const film = (
  id: string,
  title: string,
  description: string,
  video: string,
): Film => ({
  id,
  title,
  description,
  url: `https://www.youtube.com/shorts/${video}`,
});

export const films: Film[] = [
  film("kilic", "Kılıç", "Filin yerinden oynatamadığı kılıcı küçük bir kız çıkarıyor.", "fX5c885KWpI"),
  film("tek-ip", "Tek İp", "Kedi ipin ucunu buluyor, bütün dünya sökülüyor.", "cEnENwoI3ak"),
  film("domino", "Domino", "Her domino taşı bir öncekinin bir buçuk katı.", "YqIbmLluk4Y"),
  film("teneke-adam", "Teneke Adam", "Teneke Adam dolapta eski kafasını buluyor.", "TRtb3GJILbQ"),
  film("denge", "Denge", "Ev uçurumda sallanıyor, ev sahibi uyuyor.", "wLq11onbDVg"),
];
