class Api::V1::HealthController < ApplicationController
  def db
    ActiveRecord::Base.with_connection do |connection|
      connection.select_value("SELECT 1")
    end

    render json: { status: "ok" }
  end
end
