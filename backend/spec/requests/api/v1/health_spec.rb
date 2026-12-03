require "rails_helper"

RSpec.describe "GET /api/v1/health/db", type: :request do
  it "returns 200 OK with a JSON body of status ok" do
    get "/api/v1/health/db"
    expect(response).to have_http_status(:ok)
    expect(response.media_type).to eq("application/json")
    expect(response.parsed_body).to eq({ "status" => "ok" })
  end
end
