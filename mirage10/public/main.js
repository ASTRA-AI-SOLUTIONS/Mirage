/* Mirage by Astra — Zero-dependency client interactions. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile navigation toggle ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  /* ---------- Video: autoplay + accessible glass controls ---------- */
  var video = document.getElementById('film-video');
  var frame = document.getElementById('video-frame');
  var playBtn = document.getElementById('play-toggle');
  var muteBtn = document.getElementById('mute-toggle');
  var fsBtn = document.getElementById('fs-toggle');
  var seek = document.getElementById('video-seek');
  var timeEl = document.getElementById('video-time');
  var userPaused = false;
  var isSeeking = false;

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function syncPlay() {
    if (!playBtn || !video) return;
    var paused = video.paused;
    playBtn.classList.toggle('is-paused', paused);
    playBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
  }

  function syncMute() {
    if (!muteBtn || !video) return;
    var unmuted = !video.muted && video.volume > 0;
    muteBtn.classList.toggle('is-unmuted', unmuted);
    muteBtn.setAttribute('aria-label', unmuted ? 'Mute video' : 'Unmute video');
  }

  function syncProgress() {
    if (!video) return;
    var dur = video.duration;
    var cur = video.currentTime;
    if (timeEl) {
      timeEl.textContent = fmtTime(cur) + ' / ' + fmtTime(isFinite(dur) ? dur : 28);
    }
    if (seek && !isSeeking && isFinite(dur) && dur > 0) {
      seek.value = String((cur / dur) * 100);
    }
  }

  function togglePlayback() {
    if (!video) return;
    if (video.paused) {
      userPaused = false;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      userPaused = true;
      video.pause();
    }
    syncPlay();
  }

  if (video) {
    if (reduce) {
      video.autoplay = false;
      video.removeAttribute('autoplay');
      video.pause();
      userPaused = true;
    }

    ['play', 'pause', 'playing', 'ended'].forEach(function (ev) {
      video.addEventListener(ev, syncPlay);
    });
    ['timeupdate', 'loadedmetadata', 'durationchange'].forEach(function (ev) {
      video.addEventListener(ev, syncProgress);
    });
    video.addEventListener('volumechange', syncMute);

    syncPlay();
    syncMute();
    syncProgress();

    video.addEventListener('click', togglePlayback);
    if (playBtn) playBtn.addEventListener('click', togglePlayback);

    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        video.muted = !video.muted;
        syncMute();
      });
    }

    if (seek) {
      seek.addEventListener('input', function () {
        isSeeking = true;
        if (isFinite(video.duration) && video.duration > 0) {
          video.currentTime = (parseFloat(seek.value) / 100) * video.duration;
          syncProgress();
        }
      });
      seek.addEventListener('change', function () { isSeeking = false; });
    }

    if (fsBtn && frame) {
      fsBtn.addEventListener('click', function () {
        if (document.fullscreenElement) {
          if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
        } else if (frame.requestFullscreen) {
          frame.requestFullscreen().catch(function () {});
        } else if (video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
      });
    }

    if ('IntersectionObserver' in window && !reduce) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            if (!userPaused && video.paused) {
              var p = video.play();
              if (p && p.catch) p.catch(function () {});
            }
          } else if (!video.paused) {
            video.pause();
          }
        });
      }, { threshold: 0.2 }).observe(video);
    }
  }

  /* ---------- Scroll reveals ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!reduce && 'IntersectionObserver' in window) {
    doc.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Copy verification note ---------- */
  var copyBtn = document.getElementById('note-copy');
  var note = document.getElementById('note');
  if (copyBtn && note) {
    copyBtn.addEventListener('click', function () {
      var text = note.textContent;
      var done = function () {
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = 'Copy note'; }, 1600);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        ta.remove();
        done();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  }

  /* ---------- Pilot form: opens a pre-filled email ---------- */
  var form = document.getElementById('pilot-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('form-status');
      var val = function (id) { return document.getElementById(id).value.trim(); };
      var name = val('f-name'), org = val('f-org'), contact = val('f-contact');
      if (!name || !org || !contact) {
        status.textContent = 'Name, organisation, and contact are required.';
        return;
      }
      var subject = 'Mirage pilot request: ' + org;
      var body = [
        'Name: ' + name,
        'Organisation: ' + org,
        'Contact: ' + contact,
        'Role: ' + val('f-role'),
        'Current workflow: ' + (val('f-notes') || 'Not given'),
        '',
        'Sent from the Mirage by Astra site.'
      ].join('\n');
      window.location.href = 'mailto:sarovarlakes@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Your mail app should open with the request filled in.';
    });
  }
})();
