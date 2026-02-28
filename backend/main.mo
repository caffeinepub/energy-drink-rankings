import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── User profiles ──────────────────────────────────────────────────────────

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // ── Community drinks ───────────────────────────────────────────────────────

  public type CommunityDrink = {
    id : Nat;
    name : Text;
    description : ?Text;
    creator : Principal;
  };

  // ratings stored separately: drinkId -> (principal -> rating)
  let communityDrinks = Map.empty<Nat, CommunityDrink>();
  let drinkRatings = Map.empty<Nat, Map.Map<Principal, Nat>>();
  var nextDrinkId = 1;

  /// Add a new community drink. Requires authenticated user.
  public shared ({ caller }) func addCommunityDrink(name : Text, description : ?Text) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can submit community drinks");
    };
    if (name.size() == 0) {
      Runtime.trap("Drink name is required");
    };
    let id = nextDrinkId;
    nextDrinkId += 1;
    let drink : CommunityDrink = {
      id;
      name;
      description;
      creator = caller;
    };
    communityDrinks.add(id, drink);
    drinkRatings.add(id, Map.empty<Principal, Nat>());
    id;
  };

  /// List all community drinks. Public read — no auth required.
  public query func listCommunityDrinks() : async [CommunityDrink] {
    communityDrinks.values().map(
        func(d : CommunityDrink) : CommunityDrink { d },
      ).toArray();
  };

  /// Retrieve a specific community drink. Public read — no auth required.
  public query func getCommunityDrink(drinkId : Nat) : async ?CommunityDrink {
    communityDrinks.get(drinkId);
  };

  // ── Ratings ────────────────────────────────────────────────────────────────

  /// Submit or update the caller's rating for a drink. Requires authenticated user.
  public shared ({ caller }) func rateDrink(drinkId : Nat, rating : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to rate drinks");
    };
    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };
    switch (drinkRatings.get(drinkId)) {
      case (null) { Runtime.trap("Drink not found") };
      case (?ratings) {
        ratings.add(caller, rating);
        drinkRatings.add(drinkId, ratings);
      };
    };
  };

  /// Retrieve all ratings for a given drink (for community aggregate).
  /// Public read — no auth required.
  public query func getDrinkRatings(drinkId : Nat) : async [(Principal, Nat)] {
    switch (drinkRatings.get(drinkId)) {
      case (null) { [] };
      case (?ratings) {
        ratings.entries().toArray();
      };
    };
  };

  /// Retrieve the calling user's own rating for a drink. Requires authenticated user.
  public query ({ caller }) func getMyRating(drinkId : Nat) : async ?Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view your rating");
    };
    switch (drinkRatings.get(drinkId)) {
      case (null) { null };
      case (?ratings) { ratings.get(caller) };
    };
  };
};
