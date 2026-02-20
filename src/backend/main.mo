import OutCall "http-outcalls/outcall";
import Text "mo:core/Text";

actor {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  func makeOutcall(url : Text, body : Text, apiKey : Text) : async Text {
    let fullUrl = url # "?key=" # apiKey;
    await OutCall.httpPostRequest(
      fullUrl,
      [{ name = "Content-Type"; value = "application/json" }],
      body,
      transform,
    );
  };

  public shared ({ caller }) func generateVideo(apiKey : Text, videoType : Text) : async Text {
    let apiEndpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent";
    let prompt = "{ \"contents\": [{ \"role\": \"user\", \"parts\": [{ \"text\": \"Generate a " # videoType # " video using Veo 3\" }] }] }";
    await makeOutcall(apiEndpoint, prompt, apiKey);
  };

  public shared ({ caller }) func publishToYouTube(apiKey : Text, videoId : Text, videoTitle : Text, description : Text) : async Text {
    let apiEndpoint = "https://youtube.googleapis.com/youtube/v3/videos" # "?key=" # apiKey;
    let videoMetadata = "{
      \"snippet\": {
        \"title\": \"" # videoTitle # "\",
        \"description\": \"" # description # "\"
      },
      \"status\": {
        \"privacyStatus\": \"public\"
      }
    }";
    let videoUploadUrl = "https://www.googleapis.com/upload/youtube/v3/videos" # "?uploadType=media&key=" # apiKey;
    let _ = await makeOutcall(videoUploadUrl, videoId, apiKey);
    await makeOutcall(apiEndpoint, videoMetadata, apiKey);
  };
};
