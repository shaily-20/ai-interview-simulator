/**
 * Placeholder for server-side transcription (e.g. Whisper).
 * The MVP uses browser SpeechRecognition on the client; audio uploads can wire here later.
 */
async function transcribeAudioBuffer(_buffer, _mimeType) {
  throw new Error('Server-side transcription is not configured');
}

module.exports = { transcribeAudioBuffer };
