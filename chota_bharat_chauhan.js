$BASS:
note("D2 D2 A1 C2")
.slow(2)
.sound("sawtooth")
.lpf(400)
.gain(0.8)


$melody:
note("D4 F#4 A4 C#5 A4 F#4 E4 D4")
.slow(2)
.sound("triangle")
.attack(0.1)
.release(0.5)
.lpf(2500)
.room(0.5)
.gain(0.8)


$arp:
n("0 2 4 7 4 2 5 4")
.chord("<D^7 F#-9 C#- A>")
.voicing()
.sound("supersaw")
.fast(2)
.delay(0.3)
.room(0.4)
.gain(0.45)


$chord:
chord("<D^7 F#-9 C#- A>")
.voicing()
.sound("supersaw")
.slow(2)
.attack(0.4)
.release(2)
.lpf(1800)
.room(0.7)
.gain(0.5)


$hat:
sound("hh:2")
.beat("0,2,4,6,8,10,12,14",16)
.gain(0.5)


$kick:
sound("bd:1")
.beat("0,8,10,14",16)
.gain(0.9)


$snare:
sound("sd:1")
.beat("4,12",16)
.gain(0.7)
.room(0.2)


$lead:
note("A4 C#5 D5 F#5 E5 C#5 A4 F#4")
.slow(4)
.sound("sine")
.attack(0.05)
.release(0.8)
.delay(0.4)
.room(0.8)
.gain(0.6)
