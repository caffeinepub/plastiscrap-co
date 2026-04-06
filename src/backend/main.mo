import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  type Stats = {
    yearsInBusiness : Nat;
    warehouses : Nat;
    clients : Nat;
    cargoHandled : Nat;
  };

  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(cs1 : ContactSubmission, cs2 : ContactSubmission) : Order.Order {
      Nat.compare(cs1.id, cs2.id);
    };
  };

  var nextContactId = 0;
  var lastStatsUpdateTime = 0;

  let contactSubmissions = Map.empty<Nat, ContactSubmission>();
  let admins = Map.empty<Principal, Nat>();

  var stats : Stats = {
    yearsInBusiness = 10;
    warehouses = 5;
    clients = 3_000;
    cargoHandled = 8_000;
  };

  public query ({ caller }) func isAdmin() : async Bool {
    admins.containsKey(caller);
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async Nat {
    let id = nextContactId;
    nextContactId += 1;

    let submission : ContactSubmission = {
      id;
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactSubmissions.add(id, submission);
    id;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    assertAdmin(caller);
    contactSubmissions.values().toArray().sort();
  };

  public query ({ caller }) func getStats() : async Stats {
    stats;
  };

  func assertAdmin(id : Principal) {
    if (not admins.containsKey(id)) {
      Runtime.trap("Must be admin.");
    };
  };
};
