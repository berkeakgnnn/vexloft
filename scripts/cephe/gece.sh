#!/bin/bash
# Draws everything below the entry (gece.py) into cikti/. Skips what is there, so it can be stopped and started again.
# bash scripts/cephe/gece.sh   ~40 minutes on an RTX 3060 Ti
cd "$(dirname "$0")"; C=cikti
ciz() { [ -s "$C/$1" ] || node render.mjs gece.py "$C/$1" "${@:2}" | grep -v HIPEW; }
for s in genis dik; do d=; [ $s = dik ] && d=dik
  ciz nokta-$s.json nokta $d
  ciz maske-safak-$s.png safak maske $d
  ORNEK=192 ciz film-$s.png film $d; ORNEK=192 ciz film-$s-perde.png film perde $d
  ORNEK=192 ciz safak-$s.png safak $d; ORNEK=192 ciz safak-$s-golge.png safak golge $d
  ORNEK=192 ciz sabah-$s.png sabah $d; ORNEK=192 ciz sabah-$s-kapali.png sabah kapali $d
done
for s in dik genis; do d=; o=.5556; [ $s = dik ] && d=dik && o=.56
  for y in fecir kusluk; do [ -s $C/$y-$s/yol.json ] || OLCEK=$o ORNEK=80 node render.mjs gece.py $C/$y-$s $y $y=36 $d | grep -v HIPEW; done
done
for is in surekli-tiyatro barbersparis alkor loc zamlandi astra hollowcall 5clues; do
  ORNEK=192 ciz oda-$is-genis.png oda is=$is; ORNEK=192 ciz oda-$is-dik.png oda is=$is dik
done
echo HEPSI TAMAM
