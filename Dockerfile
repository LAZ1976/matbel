# Use the official .NET ASP.NET Core runtime image
# This image contains the runtime needed to run the application
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
WORKDIR /app
EXPOSE 8080

# Copy the published application files to the container
COPY . .

# Set the entry point for the application
ENTRYPOINT ["dotnet", "PMEquipamentos.Web.dll"]
