const originalImg = document.getElementById('mimg');
const downloadBtn = document.getElementById("downloadBtn");
function pickImage(_0x218603) {
  if (_0x218603.target.files && _0x218603.target.files[0x0]) {
    const _0x41df4c = URL.createObjectURL(_0x218603.target.files[0x0]);
    const _0x4215f0 = new Image();
    _0x4215f0.onload = function () {
      const _0x5bc582 = document.createElement("canvas");
      const _0x3ff9a0 = _0x5bc582.getContext('2d');
      _0x5bc582.width = _0x4215f0.width;
      _0x5bc582.height = _0x4215f0.height;
      _0x3ff9a0.drawImage(_0x4215f0, 0x0, 0x0, _0x5bc582.width, _0x5bc582.height);
      var _0x3c64d2 = Math.floor(_0x5bc582.height * 0.13);
      var _0x24109c = 0x0;
      if (_0x5bc582.height > _0x5bc582.width) {
        _0x24109c = Math.floor(_0x5bc582.height * 0.02);
      }
      _0x3ff9a0.save();
      _0x3ff9a0.globalAlpha = 0.5;
      _0x3ff9a0.fillStyle = "#222";
      _0x3ff9a0.fillRect(0x0, _0x5bc582.height - _0x3c64d2 + _0x24109c, _0x5bc582.width, _0x3c64d2 - _0x24109c);
      _0x3ff9a0.restore();
      const _0x245df7 = new Image();
      _0x245df7.onload = function () {
        var _0x2f46ba = _0x3c64d2;
        if (_0x24109c != 0x0) {
          _0x2f46ba = _0x2f46ba - _0x3c64d2 / 0x5;
        }
        const _0x458423 = _0x2f46ba / 0x5;
        _0x3ff9a0.drawImage(_0x245df7, _0x458423, _0x5bc582.height - _0x3c64d2 + _0x24109c, _0x2f46ba, _0x2f46ba);
        _0x3ff9a0.font = "bold " + _0x2f46ba / 5.2 + "px Arial";
        _0x3ff9a0.fillStyle = "#fff";
        _0x3ff9a0.fillText("MEDIA UNIT", _0x2f46ba + _0x458423, _0x5bc582.height - _0x3c64d2 + _0x458423 * 1.9 + _0x24109c);
        _0x3ff9a0.font = _0x2f46ba / 5.2 + "px Arial";
        _0x3ff9a0.fillText("KU/WELLAWA CENTRAL COLLEGE", _0x2f46ba + _0x458423, _0x5bc582.height - _0x3c64d2 + _0x458423 * 3.3 + _0x24109c);
        _0x3ff9a0.font = "bold " + _0x2f46ba / 0x4 + "px Arial";
        _0x3ff9a0.fillText("2026", _0x5bc582.width - _0x2f46ba + _0x458423, _0x5bc582.height - _0x3c64d2 + _0x458423 * 0x3 + _0x24109c);
        _0x3ff9a0.font = _0x2f46ba / 5.5 + "px Arial";
        _0x3ff9a0.fillStyle = "#ccc";
        _0x3ff9a0.fillText("© 2026 Wellawa Central College. All rights reserved.", _0x2f46ba + _0x458423, _0x5bc582.height - _0x458423 * 0.8);
        originalImg.src = _0x5bc582.toDataURL();
        downloadBtn.href = _0x5bc582.toDataURL("image/png");
        downloadBtn.download = "watermarked-image.png";
        downloadBtn.style.display = "inline-block";
      };
      _0x245df7.src = "mulogo.png";
    };
    _0x4215f0.src = _0x41df4c;
  }
}
function bulkImage(_0x25cb86) {
  if (_0x25cb86.target.files && _0x25cb86.target.files.length > 0x0) {
    const _0xa75d82 = Array.from(_0x25cb86.target.files);
    function _0x48114a(_0x35d455) {
      return new Promise((_0x211fd0, _0x26c5c0) => {
        const _0x58f412 = URL.createObjectURL(_0x35d455);
        const _0xa30967 = new Image();
        _0xa30967.onload = function () {
          const _0x5a76d6 = document.createElement('canvas');
          const _0x425633 = _0x5a76d6.getContext('2d');
          _0x5a76d6.width = _0xa30967.width;
          _0x5a76d6.height = _0xa30967.height;
          _0x425633.drawImage(_0xa30967, 0x0, 0x0, _0x5a76d6.width, _0x5a76d6.height);
          var _0x3839b3 = Math.floor(_0x5a76d6.height * 0.13);
          var _0x4f0716 = 0x0;
          if (_0x5a76d6.height > _0x5a76d6.width) {
            _0x4f0716 = Math.floor(_0x5a76d6.height * 0.02);
          }
          _0x425633.save();
          _0x425633.globalAlpha = 0.5;
          _0x425633.fillStyle = "#222";
          _0x425633.fillRect(0x0, _0x5a76d6.height - _0x3839b3 + _0x4f0716, _0x5a76d6.width, _0x3839b3 - _0x4f0716);
          _0x425633.restore();
          const _0x11044b = new Image();
          _0x11044b.onload = function () {
            var _0x28cdae = _0x3839b3;
            if (_0x4f0716 != 0x0) {
              _0x28cdae = _0x28cdae - _0x3839b3 / 0x5;
            }
            const _0x55486f = _0x28cdae / 0x5;
            _0x425633.drawImage(_0x11044b, _0x55486f, _0x5a76d6.height - _0x3839b3 + _0x4f0716, _0x28cdae, _0x28cdae);
            _0x425633.font = "bold " + _0x28cdae / 5.2 + "px Arial";
            _0x425633.fillStyle = "#fff";
            _0x425633.fillText("MEDIA UNIT", _0x28cdae + _0x55486f, _0x5a76d6.height - _0x3839b3 + _0x55486f * 1.9 + _0x4f0716);
            _0x425633.font = _0x28cdae / 5.2 + "px Arial";
            _0x425633.fillText("KU/WELLAWA CENTRAL COLLEGE", _0x28cdae + _0x55486f, _0x5a76d6.height - _0x3839b3 + _0x55486f * 3.3 + _0x4f0716);
            _0x425633.font = "bold " + _0x28cdae / 0x4 + "px Arial";
            _0x425633.fillText("2026", _0x5a76d6.width - _0x28cdae + _0x55486f, _0x5a76d6.height - _0x3839b3 + _0x55486f * 0x3 + _0x4f0716);
            _0x425633.font = _0x28cdae / 5.5 + "px Arial";
            _0x425633.fillStyle = "#ccc";
            _0x425633.fillText("© 2026 Wellawa Central College. All rights reserved.", _0x28cdae + _0x55486f, _0x5a76d6.height - _0x55486f * 0.8);
            const _0x49a173 = document.createElement('a');
            _0x49a173.href = _0x5a76d6.toDataURL("image/png");
            _0x49a173.download = _0x35d455.name.replace(/\.[^/.]+$/, '') + "_watermarked.png";
            document.body.appendChild(_0x49a173);
            _0x49a173.click();
            document.body.removeChild(_0x49a173);
            _0x211fd0();
          };
          _0x11044b.onerror = _0x26c5c0;
          _0x11044b.src = "mulogo.png";
        };
        _0xa30967.onerror = _0x26c5c0;
        _0xa30967.src = _0x58f412;
      });
    }
    (async () => {
      for (const _0x2d5671 of _0xa75d82) {
        try {
          await _0x48114a(_0x2d5671);
        } catch (_0x29a67f) {
          alert("Error processing image: " + _0x2d5671.name);
        }
      }
    })();
  }
}
