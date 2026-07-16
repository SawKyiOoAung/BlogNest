export interface Subscription {
    'user_id' : number,
    'plan_id' : number,
    'starts_at' : string,
    'ends_at' : string,
    'status' : 'active' | 'expired' | 'cancelled',
    'created_at' : string,
    'delelted_at' : string,
}